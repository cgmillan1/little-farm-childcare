#!/usr/bin/env python3
"""Security tests for the Little Farm schema on a local Postgres (never on Supabase).
Usage: python3 supabase/tests/rls_test.py  (needs local postgres and the client-app-kit shim)."""
import subprocess, sys, os, glob

HERE = os.path.dirname(os.path.abspath(__file__))
SCHEMA = sorted(glob.glob(os.path.join(HERE, '..', '0*.sql')))
SHIM = os.environ.get('SHIM') or os.path.join(HERE, 'supabase_shim.sql')
DB = 'lfc_test'
A = '11111111-1111-1111-1111-111111111111'  # owner
B = '22222222-2222-2222-2222-222222222222'  # teacher
C = '33333333-3333-3333-3333-333333333333'  # random signed-up person

def psql(sql, db=DB):
    r = subprocess.run(['su', 'postgres', '-c', f'psql -X -q -tA -v ON_ERROR_STOP=1 -d {db}'], input=sql, capture_output=True, text=True)
    return r.returncode, (r.stdout.strip(), r.stderr.strip())

def as_(role, uid, sql, headers='{}'):
    pre = f"begin; set local role {role}; select set_config('request.jwt.claim.sub', '{uid or ''}', true); select set_config('request.headers', '{headers}', true);\n"
    code, (out, err) = psql(pre + sql + '\ncommit;')
    lines = [l for l in out.splitlines() if l.strip() != '']
    return code, lines[-1] if lines else '', err

passed = failed = 0
def check(name, cond, extra=''):
    global passed, failed
    if cond: passed += 1; print('  ok  ', name)
    else: failed += 1; print('  FAIL', name, extra)

def ok(name, role, uid, sql, expect=None, headers='{}'):
    code, out, err = as_(role, uid, sql, headers)
    check(name, code == 0 and (expect is None or out == expect), f'code={code} out={out!r} err={err[-200:]}')
    return out

def denied(name, role, uid, sql):
    code, out, err = as_(role, uid, sql)
    check(name, code != 0, f'out={out!r}')

subprocess.run(['su', 'postgres', '-c', f'dropdb --if-exists {DB}; createdb {DB}'], capture_output=True)
code, (o, e) = psql(open(SHIM).read())
if code: print(e); sys.exit(1)
for f in SCHEMA:
    code, (o, e) = psql(open(f).read())
    if code: print(f, e); sys.exit(1)
psql(f"insert into auth.users values ('{A}','owner@x.com'),('{B}','teacher@x.com'),('{C}','someone@x.com');")

print('Anonymous visitors')
for t in ['sections', 'family_views', 'family_inbox', 'staff_members', 'staff_invites', 'applications', 'push_subs', 'app_private', 'portal_attempts']:
    denied(f'anon cannot read {t}', 'anon', None, f'select count(*) from public.{t};')
ok('anon reads public_info', 'anon', None, 'select count(*) from public.public_info;', '1')
denied('anon cannot save sections', 'anon', None, "select public.save_section('ops','{}',0);")
denied('anon cannot call portal_check', 'anon', None, "select * from public.portal_check('x','1');")
denied('anon cannot publish', 'anon', None, "select public.publish_family('f1','tok-aaaaaaaaaaaaaaaaaaaa','1234','{}','{}');")
denied('anon cannot insert into sections', 'anon', None, "insert into public.sections(key) values ('x');")

print('Staff roles')
psql("insert into public.app_private (key, value) values ('setup_code', jsonb_build_object('hash', public.sha256_hex('SETUP-1234')));")
ok('claim without code refused', 'authenticated', C, "select public.claim_owner('Hacker', 'guess');", 'bad_code')
denied('anon cannot read the setup code', 'anon', None, "select value from public.app_private;")
ok('owner claims with the code', 'authenticated', A, "select public.claim_owner('Cristian', 'SETUP-1234');", 'owner')
ok('code is gone after use', 'postgres', None, "select count(*) from public.app_private where key = 'setup_code';", '0')
ok('second claim does not make owner', 'authenticated', C, "select coalesce(public.claim_owner('Hacker', 'SETUP-1234'),'none');", 'none')
ok('random user is not staff', 'authenticated', C, 'select public.is_staff();', 'f')
ok('random user sees no sections', 'authenticated', C, 'select count(*) from public.sections;', '0')
denied('random user cannot save ops', 'authenticated', C, "select public.save_section('ops','{}',0);")
denied('teacher cannot invite (not yet staff)', 'authenticated', B, "select public.invite_staff('x@y.com','X','owner');")
ok('random user cannot join without invite', 'authenticated', C, "select coalesce(public.join_center(),'none');", 'none')
ok('owner invites teacher', 'authenticated', A, "select public.invite_staff('Teacher@x.com','Ana','teacher'); select 1;", '1')
ok('teacher joins', 'authenticated', B, 'select public.join_center();', 'teacher')
ok('teacher reads ops only', 'authenticated', B, 'select string_agg(key, \',\') from public.sections;', 'ops')
ok('owner reads both', 'authenticated', A, "select string_agg(key, ',' order by key) from public.sections;", 'money,ops')
ok('teacher saves ops', 'authenticated', B, "select public.save_section('ops','{\"a\":1}',0);", '1')
ok('stale save conflicts', 'authenticated', A, "select public.save_section('ops','{\"a\":2}',0);", '-1')
denied('teacher cannot save money', 'authenticated', B, "select public.save_section('money','{}',0);")
ok('owner saves money', 'authenticated', A, "select public.save_section('money','{\"ledger\":[]}',0);", '1')
ok('teacher versions hide money', 'authenticated', B, 'select public.section_versions()::text;', '{"ops": 1}')
ok('teacher sees no applications', 'authenticated', B, 'select count(*) from public.applications;', '0')
denied('teacher cannot invite', 'authenticated', B, "select public.invite_staff('z@y.com','Z','owner');")
denied('teacher cannot change public info', 'authenticated', B, "select public.set_public_info('{\"enrollOpen\":true}');")
denied('direct update of sections blocked', 'authenticated', A, "update public.sections set data='{}' where key='ops';")

print('Parent portal')
TOK1, TOK2 = 'tok-family-one-aaaaaaaaaaaa', 'tok-family-two-bbbbbbbbbbbb'
denied('teacher cannot publish money view', 'authenticated', B, f"select public.publish_family('f1','{TOK1}','1234','{{}}','{{\"balance\":5}}');")
ok('teacher publishes daily view', 'authenticated', B, f"select public.publish_family('f1','{TOK1}','1234','{{\"kids\":[\"Sofia\"]}}',null); select 1;", '1')
ok('owner publishes money view', 'authenticated', A, f"select public.publish_family('f1','{TOK1}','1234',null,'{{\"balance\":5}}'); select public.publish_family('f2','{TOK2}','2468','{{\"kids\":[\"Olivia\"]}}','{{\"balance\":9}}'); select 1;", '1')
denied('weak token refused', 'authenticated', A, "select public.publish_family('f3','short','1234','{}',null);")
ok('right PIN opens own family only', 'anon', None, f"select (public.portal_open('{TOK1}','1234'))->'ops'->>'kids';", '["Sofia"]')
ok('money part kept after daily publish', 'anon', None, f"select (public.portal_open('{TOK1}','1234'))->'money'->>'balance';", '5')
ok('bad link says link', 'anon', None, "select public.portal_open('nope-nope-nope-nope','1234')->>'error';", 'link')
ok('wrong PIN counts down', 'anon', None, f"select public.portal_open('{TOK2}','0000')->>'left';", '4')
for i in range(3): as_('anon', None, f"select public.portal_open('{TOK2}','0000');")
ok('fifth wrong PIN locks', 'anon', None, f"select public.portal_open('{TOK2}','0000')->>'error';", 'locked')
ok('right PIN still locked', 'anon', None, f"select public.portal_open('{TOK2}','2468')->>'error';", 'locked')
ok('other family unaffected', 'anon', None, f"select public.portal_open('{TOK1}','1234')->>'family';", 'f1')
ok('PIN change takes effect', 'authenticated', A, f"select public.publish_family('f1','{TOK1}','5555',null,null); select public.portal_open('{TOK1}','5555')->>'family';", 'f1')
ok('old PIN rejected', 'anon', None, f"select public.portal_open('{TOK1}','1234')->>'error';", 'pin')
ok('parent posts a message', 'anon', None, f"select public.portal_post('{TOK1}','5555','message','{{\"text\":\"hola\"}}')->>'ok';", 'true')
ok('wrong PIN cannot post', 'anon', None, f"select public.portal_post('{TOK1}','1111','message','{{\"text\":\"x\"}}')->>'error';", 'pin')
denied('unknown kind refused', 'anon', None, f"select public.portal_post('{TOK1}','5555','ledger','{{}}');")
ok('pending shows in portal', 'anon', None, f"select jsonb_array_length(public.portal_open('{TOK1}','5555')->'pending');", '1')
ok('teacher sees inbox', 'authenticated', B, 'select count(*) from public.family_inbox where processed_at is null;', '1')
ok('teacher marks done', 'authenticated', B, 'select public.inbox_done(array(select id from public.family_inbox)); select count(*) from public.family_inbox where processed_at is null;', '0')
denied('anon cannot mark done', 'anon', None, 'select public.inbox_done(array[1::bigint]);')
ok('portal push saved', 'anon', None, f"select public.portal_push('{TOK1}','5555','https://push.example/abc','k','a','es')->>'ok';", 'true')
denied('push needs https', 'anon', None, f"select public.portal_push('{TOK1}','5555','http://x','k','a','es');")
ok('owner unpublishes family', 'authenticated', A, f"select public.unpublish_family('f2'); select public.portal_open('{TOK2}','2468')->>'error';", 'locked')

print('Online enrollment')
APP = '{"child":{"first":"Leo"},"signature":"Ana Perez"}'
ok('closed enrollment refused', 'anon', None, f"select public.submit_application('{APP}')->>'error';", 'closed')
ok('owner opens enrollment', 'authenticated', A, "select public.set_public_info('{\"enrollOpen\":true}'); select 1;", '1')
H = '{"x-forwarded-for":"1.2.3.4"}'
ok('incomplete refused', 'anon', None, "select public.submit_application('{\"child\":{}}')->>'error';", 'incomplete', H)
for i in range(3): ok(f'application {i+1} accepted', 'anon', None, f"select public.submit_application('{APP}')->>'ok';", 'true', H)
ok('4th from same address limited', 'anon', None, f"select public.submit_application('{APP}')->>'error';", 'rate', H)
ok('other address still works', 'anon', None, f"select public.submit_application('{APP}')->>'ok';", 'true', '{"x-forwarded-for":"5.6.7.8"}')
ok('owner reads applications', 'authenticated', A, 'select count(*) from public.applications;', '4')
denied('teacher cannot set application', 'authenticated', B, "select public.set_application((select id from public.applications limit 1),'accepted','');")

print('Server-only functions')
denied('anon cannot bump counters', 'anon', None, "select public.bump_counter('ai:x', 5);")
denied('staff cannot bump counters', 'authenticated', A, "select public.bump_counter('ai:x', 5);")
ok('service role counts', 'service_role', None, "select public.bump_counter('ai:t', 2); select public.bump_counter('ai:t', 2);", 't')
ok('service role cap reached', 'service_role', None, "select public.bump_counter('ai:t', 2);", 'f')

print('Removing staff')
denied('owner cannot remove self', 'authenticated', A, f"select public.remove_staff('{A}', null);")
ok('owner removes teacher', 'authenticated', A, f"select public.remove_staff('{B}', null); select 1;", '1')
ok('removed teacher sees nothing', 'authenticated', B, 'select count(*) from public.sections;', '0')

print(f'\n{passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
