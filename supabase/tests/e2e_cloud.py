#!/usr/bin/env python3
"""End-to-end test of the real mode against fake_supabase.py (local only). Needs the server on :8790 with a fresh DB."""
import asyncio, json, sys, urllib.request
from playwright.async_api import async_playwright

BASE = 'http://localhost:8790'
CFG = json.dumps({'url': BASE, 'key': 'test-publishable-key', 'vapid': ''})
results = []
def check(name, cond, extra=''):
    results.append(cond); print(('  ok   ' if cond else '  FAIL ') + name + ('' if cond else ' ' + str(extra)))

def calls():
    return json.loads(urllib.request.urlopen(BASE + '/__calls').read())

async def ctx(p, w=390, h=844):
    b = await p.chromium.launch()
    c = await b.new_context(viewport={'width': w, 'height': h})
    await c.add_init_script(f"localStorage.setItem('lfc-cloud-test', {json.dumps(CFG)})")
    pg = await c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and '401' not in m.text and 'Failed to load resource' not in m.text else None)
    return b, pg, errs

async def settle(pg, ms=2500):
    await pg.wait_for_timeout(ms)

async def main():
    async with async_playwright() as p:
        print('Owner signs up and claims the center')
        bo, o, oerr = await ctx(p, 1280, 860)
        await o.goto(BASE + '/admin/'); await o.wait_for_selector('#af')
        check('sign-in screen shown, app hidden', await o.locator('.shell').is_hidden())
        await o.click('[data-m=up]'); await o.fill('[name=e]', 'owner@x.com'); await o.fill('[name=p]', 'short'); await o.click('#af button')
        check('short password rejected', 'at least 8' in await o.inner_text('#auth') or 'al menos 8' in await o.inner_text('#auth'))
        await o.click('[data-m=up]') if await o.locator('[data-m=up]').count() else None
        await o.fill('[name=e]', 'owner@x.com'); await o.fill('[name=p]', 'farmfarm1'); await o.click('#af button')
        await o.wait_for_selector('#of', state='attached')
        await o.click('.auth-owner summary'); await o.fill('#of [name=n]', 'Cristian'); await o.fill('#of [name=c]', 'WRONG'); await o.click('#of button')
        await o.wait_for_selector('.auth-msg.bad'); check('wrong setup code refused', 'código' in (await o.inner_text('#auth')).lower() or 'code' in (await o.inner_text('#auth')).lower())
        await o.click('.auth-owner summary'); await o.fill('#of [name=n]', 'Cristian'); await o.fill('#of [name=c]', 'SETUP-1234'); await o.click('#of button')
        await o.wait_for_selector('#side .nav-btn'); await settle(o)
        role = await o.evaluate('window.LFC_ROLE'); check('owner role', role == 'owner', role)
        check('starts with no sample children', await o.evaluate('LFC.load().kids.length') == 0)
        check('demo bar hidden', not await o.locator('#demo-bar').is_visible())
        check('sync pill says saved', (await o.get_attribute('#sync', 'data-s')) == 'saved', await o.get_attribute('#sync', 'data-s'))

        print('Owner opens online enrollment')
        await o.evaluate("LFCX._ctx().go('enroll')"); await settle(o, 800)
        await o.click('[data-act=apset]'); await o.check('#aps [name=open]'); await o.fill('#aps [name=fee]', '80'); await o.click('#aps button.primary'); await settle(o, 800)

        print('A family applies online (anonymous)')
        bp, a, aerr = await ctx(p)
        await a.goto(BASE + '/inscripcion/'); await a.wait_for_selector('#ef')
        await a.fill('[data-p="child.first"]', 'Leo'); await a.fill('[data-p="child.last"]', 'Pérez (ejemplo)'); await a.fill('[data-p="child.dob"]', '2022-05-10')
        await a.click('#go'); check('potty required', 'baño' in await a.inner_text('#err') or 'potty' in await a.inner_text('#err'))
        await a.check('[data-p="child.potty"]'); await a.click('#go')
        await a.fill('[data-p="parents.0.name"]', 'Ana Pérez'); await a.fill('[data-p="parents.0.phone"]', '801-555-0150'); await a.fill('[data-p="parents.0.email"]', 'ana@example.com')
        await a.fill('[data-p="address"]', 'West Jordan, UT'); await a.fill('[data-p="emergency.name"]', 'Rosa'); await a.fill('[data-p="emergency.phone"]', '801-555-0151'); await a.click('#go')
        await a.check('[data-al=peanut]'); await a.click('#go')
        await a.fill('[data-p=signature]', 'Ana Pérez'); await a.check('[data-p=guard]'); await a.click('#go')
        await a.wait_for_selector('div.done'); dt = (await a.inner_text('div.done')).lower(); check('application sent', 'enviada' in dt or 'sent' in dt, dt)

        print('Owner accepts it')
        await o.evaluate("LFCX._ctx().go('home')"); await o.evaluate("LFCX._ctx().go('enroll')")
        await o.reload(); await o.wait_for_selector('#side .nav-btn'); await o.evaluate("LFCX._ctx().go('enroll')"); await settle(o, 1200)
        await o.click('[data-act=apopen]'); await o.click('#apf button[value=accept]'); await settle(o, 1500)
        info = await o.evaluate("(() => { const S = LFC.load(); const f = S.families[0]; return { tok: f.token, pin: f.pin, kid: S.kids[0].first, allergens: S.kids[0].allergens, fee: S.ledger.length }; })()")
        check('family and child created', info['kid'] == 'Leo' and info['allergens'] == ['peanut'], info)
        check('registration fee charged', info['fee'] == 1)
        check('link and PIN shown to share', info['pin'] in await o.inner_text('#dlg'))
        await o.click('#dlg [data-act=close]')
        await settle(o, 3500)

        print('Parent opens the private link')
        bq, q, qerr = await ctx(p)
        await q.goto(BASE + '/familia/?f=' + info['tok']); await q.wait_for_selector('#pf')
        await q.fill('#pin', '0000' if info['pin'] != '0000' else '1111'); await q.click('#pf button'); await q.wait_for_selector('.pinbox b.bad')
        check('wrong PIN counts down on the server', '4' in await q.inner_text('.pinbox b.bad') or '4' in await q.inner_text('.pinbox'), await q.inner_text('.pinbox'))
        await q.fill('#pin', info['pin']); await q.click('#pf button'); await q.wait_for_selector('#tabs:not([hidden])')
        check('portal shows the child', 'Leo' in await q.inner_text('#view'))
        check('no other family data', await q.evaluate('LFC.load().families.length') == 1)
        await q.click('[data-act=tab][data-v=msgs]'); await q.fill('#mform [name=m]', 'Hola, Leo llega tarde mañana'); await q.click('#mform button'); await settle(q, 800)
        await q.click('[data-act=tab][data-v=meds]'); await q.click('[data-act=medask]')
        await q.fill('#medf [name=name]', 'Ibuprofeno'); await q.fill('#medf [name=reason]', 'Fiebre'); await q.fill('#medf [name=dose]', '5 ml'); await q.fill('#medf [name=t0]', '12:00')
        await q.fill('#medf [name=end]', '2030-01-01'); await q.fill('#medf [name=sig]', 'Ana Pérez'); await q.check('#medf [name=guard]'); await q.click('#medf button.primary'); await settle(q, 1200)
        check('pending medicine shows for parent', 'Ibuprofeno' in await q.inner_text('#view'))
        n = await o.evaluate("SB.select('family_inbox','select=id&processed_at=is.null').then(r=>r.length)")
        check('items waiting in inbox', n >= 2, n)
        check('parent alert sent to staff', any(c['fn'] == 'notify' and c['body'].get('staff') for c in calls()))

        print('Staff app picks them up')
        await o.evaluate("LFCX._ctx().go('meds')"); await settle(o, 16500)
        S = await o.evaluate("(() => { const S = LFC.load(); return { msgs: S.messages.map(m=>m.text), meds: S.meds.map(m=>[m.name,m.status]) }; })()")
        check('message arrived', any('tarde' in m for m in S['msgs']), S)
        check('medicine permission arrived as pending', ['Ibuprofeno', 'pending'] in S['meds'], S)
        await o.click('[data-act=mdreview]'); await o.check('#dlg [name=ok]'); await o.click('#dlg button[value=accept]'); await settle(o, 600)
        await o.click('[data-act=mdgive]'); await o.check('#dlg form input[type=checkbox]'); await o.click('#dlg button.primary'); await settle(o, 3000)
        check('dose shows as given', 'Given' in await o.inner_text('#view') or 'Dada' in await o.inner_text('#view'))
        check('dose push sent to family', any(c['fn'] == 'notify' and any('Ibuprofeno' in i.get('es', '') for i in c['body'].get('items', [])) for c in calls()))
        await q.reload(); await q.wait_for_selector('#tabs:not([hidden])'); await q.click('[data-act=tab][data-v=meds]')
        check('parent sees dose given', 'Activo' in await q.inner_text('#view') or 'Active' in await q.inner_text('#view'), await q.inner_text('#view'))

        print('Teacher is invited and works at the same time')
        await o.evaluate("LFCX._ctx().go('team')"); await settle(o, 1200)
        await o.fill('#tminv [name=e]', 'teacher@x.com'); await o.fill('#tminv [name=n]', 'Maestra'); await o.click('#tminv button'); await settle(o, 1000)
        bt, tch, terr = await ctx(p)
        await tch.goto(BASE + '/admin/'); await tch.wait_for_selector('#af'); await tch.click('[data-m=up]')
        await tch.fill('[name=e]', 'teacher@x.com'); await tch.fill('[name=p]', 'teacher123'); await tch.click('#af button')
        await tch.wait_for_function('window.LFCX && LFCX._ctx && document.querySelector("#bottom button")'); await settle(tch, 1500)
        check('teacher role', await tch.evaluate('window.LFC_ROLE') == 'teacher')
        navs = await tch.evaluate("[...document.querySelectorAll('#side .nav-btn')].map(b=>b.dataset.v)")
        check('teacher has no money pages', not any(x in navs for x in ['money', 'business', 'enroll', 'kioskset']), navs)
        bottom = await tch.evaluate("[...document.querySelectorAll('#bottom [data-act=tab]')].map(b=>b.dataset.v)")
        check('teacher bottom bar has no billing', 'money' not in bottom, bottom)
        check('teacher sees no ledger', await tch.evaluate('LFC.load().ledger.length') == 0)
        check('teacher sees the child', await tch.evaluate('LFC.load().kids.length') == 1)
        # both add an event at the same moment
        await o.evaluate("(() => { const S = LFC.load(); S.events.push({id:'ev-owner', date:'2030-01-02', type:'event', es:'Dueño', en:'Owner', remind:0}); LFC.save(S); })()")
        await tch.evaluate("(() => { const S = LFC.load(); S.events.push({id:'ev-teacher', date:'2030-01-03', type:'event', es:'Maestra', en:'Teacher', remind:0}); LFC.save(S); })()")
        await settle(o, 4000)
        await tch.evaluate("LFCC.flushNow()"); await settle(tch, 2000)
        await o.reload(); await o.wait_for_selector('#side .nav-btn'); await settle(o, 1500)
        ev = await o.evaluate("LFC.load().events.map(e=>e.id)")
        check('both edits kept after conflict', 'ev-owner' in ev and 'ev-teacher' in ev, ev)
        check('money still there for owner', await o.evaluate('LFC.load().ledger.length') == 1)
        await tch.evaluate("LFCX._ctx().go('meds')"); await settle(tch, 500)
        check('teacher can open medicines', 'Ibuprofeno' in await tch.inner_text('#view'))

        for name, e in [('owner', oerr), ('applicant', aerr), ('parent', qerr), ('teacher', terr)]:
            check(f'no JS errors ({name})', not e, e[:3])
        await o.screenshot(path='/tmp/e2e-owner.png'); await q.screenshot(path='/tmp/e2e-parent.png'); await tch.screenshot(path='/tmp/e2e-teacher.png')
        for b in (bo, bp, bq, bt): await b.close()
    print(f'\n{sum(results)} passed, {len(results) - sum(results)} failed')
    sys.exit(0 if all(results) else 1)

asyncio.run(main())
