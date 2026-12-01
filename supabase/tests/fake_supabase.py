#!/usr/bin/env python3
"""Local stand-in for Supabase (auth + REST + RPC + functions) on top of the local test database,
plus the static site. Test use only. Run: python3 supabase/tests/fake_supabase.py [port]"""
import json, sys, os, uuid, re
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import psycopg2

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8790
DB = os.environ.get('DB', 'lfc_e2e')
PW = {}       # email -> (password, id)
CALLS = []    # function calls recorded for tests

def conn():
    c = psycopg2.connect(dbname=DB, user='postgres', password='pg', host='localhost')
    c.autocommit = False
    return c

def run(role, uid, sql, params=(), ip='127.0.0.1'):
    c = conn()
    try:
        cur = c.cursor()
        cur.execute(f'set local role {role}')
        cur.execute("select set_config('request.jwt.claim.sub', %s, true), set_config('request.headers', %s, true)", (uid or '', json.dumps({'x-forwarded-for': ip})))
        cur.execute(sql, params)
        rows = cur.fetchall() if cur.description else []
        c.commit(); return 200, rows
    except psycopg2.Error as e:
        c.rollback(); return 400, {'message': e.pgerror or str(e), 'code': e.pgcode}
    finally:
        c.close()

ARGS = {}
def fn_args(name):
    if name not in ARGS:
        _, rows = run('postgres', None, "select proargnames, pg_get_function_result(oid), oidvectortypes(proargtypes) from pg_proc where proname=%s and pronamespace='public'::regnamespace", (name,))
        ARGS[name] = rows[0] if rows else None
    return ARGS[name]

class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def who(self):
        a = self.headers.get('Authorization', '')
        m = re.match(r'Bearer uid:([0-9a-f-]{36})', a)
        return ('authenticated', m.group(1)) if m else ('anon', None)
    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        return json.loads(self.rfile.read(n) or b'null') if n else None
    def send(self, code, obj):
        b = json.dumps(obj, default=str).encode()
        self.send_response(code); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self.send(200, {})
    def do_GET(self):
        u = urlparse(self.path)
        if u.path == '/__calls': return self.send(200, CALLS)
        if u.path == '/auth/v1/user':
            role, uid = self.who()
            if not uid: return self.send(401, {'msg': 'no'})
            email = next((e for e, v in PW.items() if v[1] == uid), '')
            return self.send(200, {'id': uid, 'email': email})
        m = re.match(r'/rest/v1/(\w+)$', u.path)
        if m:
            role, uid = self.who(); q = parse_qs(u.query); where = []; params = []
            for k, v in q.items():
                if k in ('select', 'order', 'limit'): continue
                val = v[0]
                if val.startswith('eq.'): where.append(f'{k} = %s'); params.append(val[3:])
                elif val == 'is.null': where.append(f'{k} is null')
                elif val.startswith('in.('): where.append(f'{k} = any(%s)'); params.append(val[4:-1].split(','))
            sql = f'select coalesce(json_agg(t), \'[]\') from (select * from public.{m.group(1)}' + (' where ' + ' and '.join(where) if where else '')
            if 'order' in q: col, _, d = q['order'][0].partition('.'); sql += f' order by {col} {"desc" if d == "desc" else "asc"}'
            if 'limit' in q: sql += f' limit {int(q["limit"][0])}'
            code, rows = run(role, uid, sql + ') t', params)
            return self.send(code, rows[0][0] if code == 200 else rows)
        return super().do_GET()
    def do_POST(self):
        u = urlparse(self.path); b = self.body() or {}
        if u.path == '/auth/v1/signup':
            e = b['email'].lower()
            if e in PW: return self.send(400, {'msg': 'User already registered'})
            uid = str(uuid.uuid4()); PW[e] = (b['password'], uid)
            run('postgres', None, 'insert into auth.users values (%s, %s)', (uid, e))
            return self.send(200, {'access_token': 'uid:' + uid, 'refresh_token': 'r:' + uid, 'expires_in': 3600, 'user': {'id': uid, 'email': e}})
        if u.path == '/auth/v1/token':
            g = parse_qs(u.query).get('grant_type', [''])[0]
            if g == 'password':
                e = b['email'].lower()
                if e not in PW or PW[e][0] != b['password']: return self.send(400, {'error_description': 'Invalid login credentials'})
                uid = PW[e][1]
            else:
                uid = b.get('refresh_token', '')[2:]
            return self.send(200, {'access_token': 'uid:' + uid, 'refresh_token': 'r:' + uid, 'expires_in': 3600, 'user': {'id': uid}})
        if u.path in ('/auth/v1/recover', '/auth/v1/logout'): return self.send(200, {})
        m = re.match(r'/rest/v1/rpc/(\w+)$', u.path)
        if m:
            role, uid = self.who(); info = fn_args(m.group(1))
            if not info: return self.send(404, {'message': 'no function'})
            names, ret, types = info; names = names or []
            types = [t.strip() for t in types.split(',')] if types else []
            parts, params = [], []
            for n, t in zip(names, types):
                v = b.get(n)
                if t == 'jsonb' and v is not None: v = json.dumps(v)
                parts.append(f'{n} => %s::{t}'); params.append(v)
            call = f'public.{m.group(1)}({", ".join(parts)})'
            sql = f'select {call}; ' if ret == 'void' else f'select to_jsonb({call})'
            if ret == 'void': sql = f'select 1 from (select {call}) s'
            code, rows = run(role, uid, sql, params, self.headers.get('X-Test-IP', '127.0.0.1'))
            if code != 200: return self.send(code, rows)
            return self.send(200, None if ret == 'void' else rows[0][0])
        m = re.match(r'/functions/v1/([\w-]+)$', u.path)
        if m:
            role, uid = self.who(); CALLS.append({'fn': m.group(1), 'uid': uid, 'body': b})
            if m.group(1) == 'ai-note': return self.send(200, {'es': '[ES] ' + b.get('text', ''), 'en': '[EN] ' + b.get('text', '')})
            if m.group(1) == 'notify' and b.get('vapid'): return self.send(200, {'key': 'BFakeVapidKeyForTestsOnly'})
            return self.send(200, {'sent': 0})
        return self.send(404, {})

if __name__ == '__main__':
    print(f'fake supabase on http://localhost:{PORT}')
    ThreadingHTTPServer(('0.0.0.0', PORT), H).serve_forever()
