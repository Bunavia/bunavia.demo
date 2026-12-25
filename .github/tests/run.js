// BUNAVIA automatic checks. They run on GitHub before a change goes live (see ../workflows/test-and-publish.yml).
// Local run from the repo folder:  node .github/tests/run.js
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), PORT = 8799, BASE = 'http://localhost:' + PORT + '/';
const MOCK_SITE = fs.readFileSync(path.join(__dirname, 'mock-site.js'), 'utf8');
const MOCK_ADMIN = fs.readFileSync(path.join(__dirname, 'mock-admin.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const server = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end('not found'); }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});
const fails = []; let checks = 0;
function ok(cond, what) { checks++; if (!cond) { fails.push(what); console.log('  ✗ ' + what); } }
const ignore = (m) => /tainted|getImageData|Failed to fetch|ERR_|net::/i.test(m);
async function ctx(b, opts, mock) {
  const pre = opts && opts.prelaunch; if (opts) delete opts.prelaunch;
  const c = await b.newContext(opts);
  // The site is in "online booking opens soon" mode; the booking tests run as a team member with ?preview=1
  if (!pre) await c.addInitScript(() => { try { sessionStorage.setItem('bv_preview', '1'); } catch (e) {} });
  await c.route('**/*', (r) => { const u = r.request().url();
    if (u.includes('supabase-js')) return r.fulfill({ body: mock || MOCK_SITE, contentType: 'application/javascript' });
    return u.startsWith(BASE) ? r.continue() : r.abort(); });
  return c;
}
function inDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } // same local clock as the browser

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const b = await chromium.launch();
  try {
    // 1. Every page opens without script errors and nothing is wider than the screen
    console.log('1. All pages, desktop and phone');
    const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && f !== 'admin.html');
    for (const [dn, d] of [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { ...devices['Galaxy S8'] }]]) {
      const c = await ctx(b, d);
      for (const f of pages) {
        const p = await c.newPage(); const errs = [];
        p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
        await p.goto(BASE + f + (f === 'eticket.html' ? '?demo=1' : ''), { waitUntil: 'load' });
        await p.waitForTimeout(f === 'index.html' ? 1500 : 250);
        ok(!errs.length, `${f} (${dn}) has no script errors ${errs.join(' | ')}`);
        const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
        ok(w[0] <= w[1] + 1, `${f} (${dn}) fits the screen (${w[0]} > ${w[1]})`);
        await p.close();
      }
      await c.close();
    }
    // 2. Search -> results -> checkout -> booking request (card and office)
    console.log('2. Booking flow');
    for (const pay of ['card', 'office']) {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } });
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
      await p.goto(BASE + `index.html?from=PRN&to=ZRH&dep=${inDays(20)}&ret=${inDays(27)}&trip=Return&ad=1&ch=0&inf=0&cabin=Economy&direct=0&flex=0`);
      await p.waitForTimeout(3000);
      const vis = await p.evaluate(() => [...document.querySelectorAll('body > section')].filter((e) => e.offsetHeight > 0).map((e) => e.id));
      ok(vis.length === 1 && vis[0] === 'rview', 'results page shows only the results (' + vis.join(',') + ')');
      const first = await p.$('#rvlist .fc-b'); ok(!!first, 'results are listed'); if (!first) { await c.close(); continue; }
      await first.click(); await p.waitForTimeout(300);
      const px = await p.$('.ckp');
      await (await px.$('[name=first]')).fill('Arta'); await (await px.$('[name=last]')).fill('Gashi');
      await (await px.$('[name=gender]')).selectOption('F');
      await (await px.$('[name=dobd]')).selectOption('05'); await (await px.$('[name=dobm]')).selectOption('06'); await (await px.$('[name=doby]')).selectOption('1990');
      await (await px.$('[name=nat]')).selectOption('XK');
      await p.check(`[name=pay][value=${pay}]`);
      await p.fill('#ckemail', 'test@example.com'); await p.fill('#ckphone', '+38349000000'); await p.check('#ckagree');
      await p.click('#ckpay'); await p.waitForTimeout(800);
      const done = await p.$eval('#ckdone', (e) => (e.hidden ? '' : e.innerText));
      ok(/BNV[A-Z0-9]{6}/.test(done), `booking request (${pay}) is saved and shows a reference`);
      if (pay === 'office') ok(/waiting for payment/i.test(done), 'office booking says it waits for payment');
      ok(await p.evaluate(() => localStorage.getItem('bv_ckdraft') === null), `booking draft is deleted after the booking is sent (${pay})`);
      ok(!errs.length, `booking flow (${pay}) has no script errors ${errs.join(' | ')}`);
      await c.close();
    }
    // 2b. Draft: what the customer typed is kept on the device and comes back with "Continue your booking"
    console.log('2b. Booking draft and autofill');
    {
      const c = await ctx(b, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
      await p.goto(BASE + `index.html?from=PRN&to=ZRH&dep=${inDays(20)}&ret=${inDays(27)}&trip=Return&ad=2&ch=0&inf=0&cabin=Economy&direct=0&flex=0`);
      await p.waitForTimeout(3000);
      const fb = await p.$('#rvlist .fc-b'); ok(!!fb, 'draft test: results are listed');
      if (fb) {
        await fb.click(); await p.waitForTimeout(300);
        const ac = await p.$$eval('.ckp', (l) => l.map((fs) => [fs.querySelector('[name=first]').autocomplete, fs.querySelector('[name=last]').autocomplete, fs.querySelector('[name=doby]').autocomplete, fs.querySelector('[name=first]').spellcheck]));
        ok(ac[0][0] === 'given-name' && ac[0][1] === 'family-name' && ac[0][2] === 'bday-year', 'passenger 1 can be filled in by the phone (autofill)');
        ok(ac[1][0] === 'off' && ac[1][1] === 'off', 'passenger 2 is not autofilled with the same name');
        ok(ac.every((x) => x[3] === false), 'names are not autocorrected');
        const px = await p.$('.ckp');
        await (await px.$('[name=first]')).fill('Arta'); await (await px.$('[name=last]')).fill('Gashi');
        await (await px.$('[name=dobd]')).selectOption('05'); await (await px.$('[name=dobm]')).selectOption('06'); await (await px.$('[name=doby]')).selectOption('1990');
        await (await px.$('[name=nat]')).selectOption('XK');
        await p.fill('#ckemail', 'test@example.com'); await p.waitForTimeout(700);
        ok(await p.evaluate(() => /Arta/.test(localStorage.getItem('bv_ckdraft') || '')), 'booking draft is kept while typing');
        await p.goto(BASE + 'index.html'); await p.waitForTimeout(1200);
        ok(await p.$eval('#ckres', (e) => !e.hidden && e.offsetHeight > 0), 'home page offers "Continue your booking"');
        await p.click('#ckresgo'); await p.waitForTimeout(4000);
        const back = await p.evaluate(() => { const fs = document.querySelector('.ckp'); return [document.getElementById('chk').open, fs && fs.querySelector('[name=first]').value, fs && fs.querySelector('[name=doby]').value, fs && fs.querySelector('[name=nat]').value, document.getElementById('ckemail').value, !document.getElementById('ckdraft').hidden]; });
        ok(back[0] && back[1] === 'Arta' && back[2] === '1990' && back[3] === 'XK' && back[4] === 'test@example.com' && back[5], 'continue opens the same flight with the details filled in (' + back.join(',') + ')');
        await p.click('#ckdrx'); await p.waitForTimeout(200);
        const cl = await p.evaluate(() => [document.querySelector('.ckp [name=first]').value, localStorage.getItem('bv_ckdraft'), document.getElementById('ckdraft').hidden]);
        ok(cl[0] === '' && cl[1] === null && cl[2], '"Clear details" empties the form and deletes the draft');
      }
      ok(!errs.length, 'draft flow has no script errors ' + errs.join(' | '));
      await c.close();
    }
    // 2c. My bookings shows only this account's bookings, even when the same login is also an agent (agents can read all bookings)
    {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } });
      await c.addInitScript((d) => {
        window.__loggedIn = true;
        const row = (ref, uid, first) => ({ reference: ref, user_id: uid, status: 'ticketed', created_at: '2026-12-01T10:00:00Z', total_eur: 120, payment_method: 'card', ticket_token: null, review_token: null,
          trip: { from: 'Zürich', to: 'Prishtina', a: 'ZRH', b: 'PRN', dep: d, trip: 'One way', segments: [] }, passengers: [{ first, last: 'Test', type: 'adult' }] });
        window.__bkRows = [row('BNVOWN001', 'u1', 'Arta'), row('BNVOTHER9', 'someone-else', 'Other')];
      }, inDays(20));
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
      await p.goto(BASE + 'index.html'); await p.waitForTimeout(1500);
      await p.evaluate(() => { const m = document.getElementById('mmybk'); if (m) m.click(); }); await p.waitForTimeout(800);
      const t = await p.evaluate(() => (document.getElementById('ablist') || {}).innerText || '');
      ok(/BNVOWN001/.test(t), 'My bookings lists the account\'s own booking');
      ok(!/BNVOTHER9/.test(t), 'My bookings never lists another customer\'s booking');
      ok(!errs.length, 'My bookings has no script errors ' + errs.join(' | '));
      await c.close();
    }
    // 2d. B2B partner application page
    {
      const c = await ctx(b, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
      await p.goto(BASE + 'partner.html?src=email&lang=en'); await p.waitForTimeout(400);
      ok(await p.$eval('h1', (e) => /partner of the BUNAVIA B2B platform/.test(e.textContent)), 'partner page opens in the language from the link');
      ok(await p.$$eval('#al details', (l) => l.length) === 6 && await p.$$eval('#al .cty', (l) => l.length) === 156, 'partner page lists the airlines in 6 regions and 156 countries');
      await p.fill('#alq', 'chair'); await p.waitForTimeout(150);
      ok(await p.$eval('#al', (e) => /Switzerland/.test(e.innerText) && /Chair Airlines/.test(e.innerText) && !/Lufthansa/.test(e.innerText)), 'airline search finds Chair Airlines under Switzerland');
      await p.fill('#alq', '');
      await p.click('#go'); await p.waitForTimeout(150);
      ok(await p.$eval('#msg', (e) => e.textContent.length > 0), 'partner form asks for the company name first');
      await p.fill('#company', 'Test Travel'); await p.fill('#city', 'Prishtina, Kosovo'); await p.fill('#person', 'Arta Test'); await p.fill('#email', 'arta@example.com'); await p.fill('#phone', '+383 44 000 000');
      await p.check('#agree'); await p.click('#go'); await p.waitForTimeout(400);
      const ins = await p.evaluate(() => (window.__calls || []).filter((x) => x[0] === 'insert' && x[1] === 'agency_requests').map((x) => JSON.parse(x[2])));
      ok(ins.length === 1 && ins[0].company === 'Test Travel' && ins[0].source === 'email' && ins[0].language === 'en', 'partner application is saved with its language and source');
      ok(await p.$eval('#done', (e) => !e.hidden), 'partner page thanks the applicant');
      ok(!errs.length, 'partner page has no script errors ' + errs.join(' | '));
      await c.close();
    }
    // 2c1. Register is in the menu on desktop and phone, and hidden after login
    for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      const c = await ctx(b, { viewport: vp }); const p = await c.newPage();
      await p.goto(BASE + 'index.html'); await p.waitForTimeout(300);
      await p.click('#burger'); await p.waitForTimeout(200);
      const reg = p.locator('#menu a[data-open="register"]');
      ok(await reg.isVisible(), `menu shows Register (${vp.width}px)`);
      await reg.click(); await p.waitForTimeout(300);
      ok(await p.$eval('#pr', (e) => !e.hidden), `Register in the menu opens the registration form (${vp.width}px)`);
      ok(await p.$$eval('#dtabs [data-p]', (x) => x.map((e) => e.dataset.p).join()) === 'login,register', `the account window has only Log in and Register tabs (${vp.width}px)`);
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      if (vp.width > 800) { await p.click('.nl-manage'); await p.waitForTimeout(300); ok(await p.$eval('#pm', (e) => !e.hidden) && await p.$eval('#dtabs', (e) => e.hidden), 'Manage booking in the header opens its own form, without the tabs'); }
      await c.close();
    }
    // 2c2. Before the launch: a search opens the "online booking opens soon" window, with no prices or booking
    console.log('2c2. Before the launch');
    for (const [lang, title] of [['en', 'Online booking opens soon'], ['sq', 'Rezervimet online hapen së shpejti']]) {
      const c = await ctx(b, { viewport: { width: 390, height: 844 }, prelaunch: true }); const p = await c.newPage(); const errs = [];
      p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
      await c.addInitScript((l) => { try { localStorage.setItem('bv_lang', l); } catch (e) {} }, lang);
      await p.goto(BASE + 'index.html'); await p.waitForTimeout(300);
      await p.fill('#from', 'Prishtina (PRN)'); await p.fill('#to', 'Zurich (ZRH)');
      await p.click('#depb'); await p.waitForTimeout(300);
      ok(await p.$eval('#dpk', (d) => d.open) && await p.$eval('#dpkg', (g) => !g.classList.contains('wp') && !g.querySelector('.hp') && !/€/.test(g.textContent)) && await p.$eval('#dpklg', (e) => e.hidden), `${lang}: the calendar shows no prices before the launch`);
      if (lang === 'en') {
        const c2 = await ctx(b, { viewport: { width: 390, height: 844 } }); const p2 = await c2.newPage();
        await p2.goto(BASE + 'index.html'); await p2.waitForTimeout(300); await p2.fill('#from', 'Prishtina (PRN)'); await p2.fill('#to', 'Zurich (ZRH)'); await p2.click('#depb'); await p2.waitForTimeout(300);
        ok(await p2.$eval('#dpkg', (g) => g.classList.contains('wp') && !!g.querySelector('.hp')), 'with ?preview=1 the calendar still shows prices');
        await c2.close();
      }
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      await p.$eval('#dep', (e, v) => { e.value = v; }, inDays(20)); await p.$eval('#ret', (e, v) => { e.value = v; }, inDays(27));
      await p.$eval('#q', (f) => f.requestSubmit()); await p.waitForTimeout(700);
      ok(await p.$eval('#soond', (d) => d.open) && await p.$eval('#sont', (e) => e.textContent.trim()) === title, `${lang}: search opens the "coming soon" window`);
      ok(/→/.test(await p.$eval('#sonsub', (e) => e.textContent)), `${lang}: the window shows the route that was searched`);
      ok(await p.evaluate(() => document.getElementById('rview').hidden && !document.querySelector('#rvlist .fc') && document.getElementById('rvload').hidden), `${lang}: no prices, results or booking are shown`);
      if (lang === 'en') {
        await p.click('#sonf button'); ok(/valid email/.test(await p.$eval('#sonmsg', (e) => e.textContent)), 'notify form checks the email');
        await p.fill('#sonemail', 'test@example.com'); await p.check('#sonok'); await p.click('#sonf button'); await p.waitForTimeout(300);
        ok(/Almost done/.test(await p.$eval('#sonmsg', (e) => e.textContent)), 'notify form signs up for the newsletter');
        // BUNAVIA Club waiting list: saved, then a confirmation email is requested; club.html confirms or removes
        { const q = await c.newPage(); await q.goto(BASE + 'index.html'); await q.waitForTimeout(800);
          const club = await q.evaluate(async () => { const got = []; window.__sb.functions = { invoke: (n, o) => { got.push(n + ':' + o.body.email); return Promise.resolve({}); } };
            document.getElementById('clemail').value = ' Test@Example.com '; document.getElementById('clok').checked = true; document.getElementById('clubf').requestSubmit();
            await new Promise((r) => setTimeout(r, 300)); return [got.join(), document.getElementById('clmsg').textContent, window.__calls.filter((x) => x[1] === 'club_waitlist').length]; });
          ok(club[0] === 'club-confirm:test@example.com' && /Almost done/.test(club[1]) && club[2] === 1, 'Club form saves the email and asks for a confirmation email (' + club.join(' | ') + ')');
          for (const [act, fn] of [['confirm', 'club_confirm'], ['unsubscribe', 'club_unsubscribe']]) {
            await q.goto(BASE + 'club.html?a=' + act + '&t=00000000-0000-4000-8000-000000000000'); await q.waitForTimeout(300);
            ok(await q.evaluate((n) => window.__calls.some((x) => x[0] === 'rpc' && x[1] === n), fn), 'club.html calls ' + fn);
          }
          await q.close(); }
        await p.click('#sonreg'); await p.waitForTimeout(300);
        ok(await p.$eval('#soond', (d) => !d.open) && await p.$eval('#pr', (e) => !e.hidden), '"Create a free account" opens the registration form');
        await p.goto(BASE + 'index.html?from=Prishtina%20(PRN)&to=Munich%20(MUC)&dep=' + inDays(30) + '&trip=One-way'); await p.waitForTimeout(800);
        ok(await p.$eval('#soond', (d) => d.open) && !/from=/.test(p.url()), 'a shared search link also opens the window');
        for (const [to, label] of [['Tuzla (TZL)', 'a route with no flights on that date'], ['Narnia', 'a place that is not in the airport list']]) {
          await p.$eval('#soond', (d) => d.close()); await p.goto(BASE + 'index.html'); await p.waitForTimeout(300);
          await p.click('#tripOne').catch(() => {}); await p.$eval('input[name=trip][value="One-way"]', (e) => { e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); });
          await p.fill('#from', 'Prishtina (PRN)'); await p.fill('#to', to); await p.$eval('#dep', (e, v) => { e.value = v; }, inDays(20));
          await p.$eval('#q', (f) => f.requestSubmit()); await p.waitForTimeout(600);
          ok(await p.$eval('#soond', (d) => d.open) && await p.$eval('#qerr', (e) => e.hidden) && (await p.$eval('#sonsub', (e) => e.textContent)).includes(to.replace(/ \(.*/, '')), 'the window also opens for ' + label);
        }
      }
      ok(!errs.length, `${lang}: no script errors ` + errs.join(' | '));
      await c.close();
    }
    // 2d1. Popular routes: same format, 4 destinations that change every day; price matches the search
    {
      const board = async (day) => {
        const c = await ctx(b, { viewport: { width: 1280, height: 800 } }); const p = await c.newPage(); const errs = [];
        p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); });
        await p.clock.install({ time: new Date(day + 'T10:00:00') });
        await p.goto(BASE + 'index.html'); await p.clock.runFor(800);
        const rows = await p.$$eval('#board .row', (r) => r.map((x) => ({ t: x.querySelector('.route').firstChild.textContent, price: x.querySelector('.price').firstChild.textContent, small: x.querySelector('small').textContent })));
        return { c, p, rows, errs };
      };
      const d1 = await board('2027-01-10'), d1b = await board('2027-01-10'), d2 = await board('2027-01-11');
      ok(d1.rows.length === 4 && d1.rows.every((r) => /^Prishtina → /.test(r.t) && /€\d/.test(r.price) && /PRN – [A-Z]{3}/.test(r.small) && /return, economy/.test(r.small)), 'popular routes keep the format: 4 routes with airline, duration and price');
      ok(JSON.stringify(d1.rows) === JSON.stringify(d1b.rows), 'every visitor sees the same 4 routes on the same day');
      ok(d1.rows.map((r) => r.t).join() !== d2.rows.map((r) => r.t).join(), 'the routes change the next day');
      const want = d1.rows[0];
      await d1.p.click('#board .row:first-child a.ask'); await d1.p.clock.runFor(4000);
      const first = await d1.p.$eval('#rvlist .fc', (e) => e.textContent);
      ok(first.includes(want.price.replace(/^from\s*/, '').trim()), 'the price on the route is the cheapest price the search shows (' + want.price + ')');
      ok(!d1.errs.length && !d2.errs.length, 'popular routes: no script errors ' + d1.errs.concat(d2.errs).join(' | '));
      for (const x of [d1, d1b, d2]) await x.c.close();
    }
    // 2d2. Recent searches show only today's searches and are cleared when a new day starts
    {
      const c = await ctx(b, { viewport: { width: 1280, height: 800 } }); const p = await c.newPage();
      const today = inDays(0), yest = inDays(-1), dep = inDays(30);
      await c.addInitScript(([t, y, d]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('bv_recent', JSON.stringify([
        { day: t, a: 'Prishtina (PRN)', b: 'Zurich (ZRH)', dep: d, ret: '', trip: 'One-way', cabin: 'Economy', n: { a: 1, c: 0, i: 0 } },
        { day: y, a: 'Prishtina (PRN)', b: 'Munich (MUC)', dep: d, ret: '', trip: 'One-way', cabin: 'Economy', n: { a: 1, c: 0, i: 0 } },
        { a: 'Prishtina (PRN)', b: 'Vienna (VIE)', dep: d, ret: '', trip: 'One-way', cabin: 'Economy', n: { a: 1, c: 0, i: 0 } }])); } }, [today, yest, dep]);
      await p.goto(BASE + 'index.html'); await p.waitForTimeout(600);
      const t = await p.$eval('#rcl', (e) => e.textContent);
      ok(/Zurich/.test(t) && !/Munich/.test(t) && !/Vienna/.test(t), 'recent searches show only today\'s searches');
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('bv_recent')).length) === 1, 'searches from earlier days are deleted from the browser');
      await c.close();
    }
    // 2e. Language by country (device time zone) and only the needed language file is loaded
    console.log('2e. Language by country');
    for (const [tz, loc, want, label] of [['Europe/Berlin', 'en-US', 'de', 'Germany'], ['Europe/Vienna', 'en-GB', 'de', 'Austria'], ['Europe/Zurich', 'de-CH', 'de', 'Switzerland, German browser'],
      ['Europe/Zurich', 'fr-CH', 'fr', 'Switzerland, French browser'], ['Europe/Paris', 'en-US', 'fr', 'France'], ['Europe/Belgrade', 'en-US', 'sq', 'Kosovo'], ['Europe/Berlin', 'sq-AL', 'sq', 'Germany, Albanian phone'],
      ['Europe/London', 'de-DE', 'en', 'UK'], ['America/New_York', 'en-US', 'en', 'USA']]) {
      const c = await ctx(b, { viewport: { width: 1280, height: 800 }, timezoneId: tz, locale: loc }); const p = await c.newPage(); const errs = [], js = [];
      p.on('pageerror', (e) => { if (!ignore(e.message)) errs.push(e.message); }); p.on('request', (r) => { const m = r.url().match(/i18n\/(\w+)\.js/); if (m) js.push(m[1]); });
      await p.goto(BASE + 'index.html'); await p.waitForTimeout(500);
      const exp = { de: 'So funktioniert’s', fr: 'Comment ça marche', sq: 'Si funksionon', en: 'How it works' }[want];
      ok(await p.$eval('html', (e) => e.lang) === want && await p.$eval('a[href="#how"]', (e, x) => e.textContent.trim() === x, exp), `${label}: home page opens in ${want}`);
      ok(js.join() === (want === 'en' ? '' : want), `${label}: only the ${want} text file is loaded (${js.join() || 'none'})`);
      ok(!errs.length, `${label}: no script errors ` + errs.join(' | '));
      if (label === 'Germany') {
        await p.$eval('#lang', (e) => { e.value = 'sq'; e.dispatchEvent(new Event('change')); }); await p.waitForTimeout(400);
        ok(await p.$eval('a[href="#how"]', (e) => e.textContent.trim() === 'Si funksionon') && js.join() === 'de,sq', 'switching language loads that language and translates the page');
        await p.reload(); await p.waitForTimeout(400);
        ok(await p.$eval('html', (e) => e.lang) === 'sq', 'the visitor\'s own choice wins over the country next time');
        await p.goto(BASE + 'partner.html'); await p.waitForTimeout(300);
        ok(await p.$eval('html', (e) => e.lang) === 'sq', 'partner page follows the visitor\'s choice');
      }
      if (label === 'Austria') { await p.goto(BASE + 'partner.html'); await p.waitForTimeout(300); ok(await p.$eval('html', (e) => e.lang) === 'de', 'partner page opens in German in Austria'); }
      await c.close();
    }
    // 3. Office payment is not offered for a flight tomorrow
    {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } }); const p = await c.newPage();
      await p.goto(BASE + `index.html?from=PRN&to=ZRH&dep=${inDays(1)}&trip=One%20way&ad=1&ch=0&inf=0&cabin=Economy&direct=0&flex=0`); await p.waitForTimeout(3000);
      const f = await p.$('#rvlist .fc-b'); if (f) { await f.click(); await p.waitForTimeout(300); ok(await p.$eval('#pmoffice', (e) => e.hidden), 'no office payment for a flight tomorrow'); }
      await c.close();
    }
    // 4. Agent panel: login with 2-step code, "Paid" + PNR + ticket numbers issues the ticket
    console.log('3. Agent panel');
    {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } }, MOCK_ADMIN);
      await c.addInitScript(() => { window.__MF = [{ id: 'v1', factor_type: 'totp', status: 'verified' }]; });
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
      await p.goto(BASE + 'admin.html'); await p.fill('#le', 'a@b.com'); await p.fill('#lp', 'pw'); await p.click('#login button[type=submit]');
      await p.waitForTimeout(300); await p.fill('#mfac', '123456'); await p.click('#mfa button[type=submit]'); await p.waitForTimeout(700);
      ok(await p.$eval('#app', (e) => !e.hidden), 'agent panel opens after the 2-step code');
      ok(await p.$eval('#sum', (e) => /Përmbledhja e ditës/.test(e.textContent)), 'daily summary is shown');
      ok(await p.$eval('#sum', (e) => /Emaila që nuk u dërguan/.test(e.textContent) && /BNVAAA111/.test(e.textContent)), 'summary lists automatic emails that were not sent');
      await p.click('[data-mres="7"]'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => (window.__ups || []).some((u) => u[0] === 'notify_track' && u[1].resolved_at)) && await p.$eval('#sum', (e) => !/Emaila që nuk u dërguan/.test(e.textContent)), 'an agent can mark an unsent email as handled');
      await p.click('#tb tr.cl >> nth=0'); await p.waitForTimeout(400);
      const n = await p.evaluate(() => (window.curB ? 0 : document.querySelectorAll('#bdl table.pax tr').length - 1));
      await p.selectOption('#fst', 'paid'); await p.fill('#fpnr', '6XK2PL');
      await p.fill('#ftk', Array.from({ length: Math.max(n, 1) }, (_, i) => '724-240123456' + i).join('\n'));
      await p.click('#bdf button[type=submit]'); await p.waitForTimeout(500);
      ok(await p.$eval('#fst', (e) => e.value) === 'ticketed', '"Paid" with PNR and ticket numbers becomes "ticket issued"');
      // Cancelling asks for confirmation first (the customer gets an email)
      let asked = '';
      p.removeAllListeners('dialog'); p.on('dialog', (d) => { asked = d.message(); d.dismiss(); });
      await p.selectOption('#fst', 'cancelled'); await p.click('#bdf button[type=submit]'); await p.waitForTimeout(300);
      ok(/anulohet/.test(asked), 'cancelling a booking asks for confirmation before the customer is emailed');
      // Trustpilot / Google links: a wrong link is refused, a right one is saved
      await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); document.getElementById('setrev').open = true; });
      await p.fill('#srtp', 'https://example.com/review/bunavia.com'); await p.click('#srf button[type=submit]'); await p.waitForTimeout(200);
      ok(await p.$eval('#srmsg', (e) => e.classList.contains('err')), 'review settings refuse a link that is not Trustpilot');
      await p.fill('#srtp', 'https://www.trustpilot.com/review/bunavia.com/'); await p.fill('#srgo', 'https://g.page/r/ABC123/review'); await p.click('#srf button[type=submit]'); await p.waitForTimeout(300);
      ok(await p.evaluate(() => (window.__ups || []).some((u) => u[0] === 'site_settings' && u[1].value.trustpilot === 'https://www.trustpilot.com/review/bunavia.com' && u[1].value.google)), 'review settings save the Trustpilot and Google links');
      // Manager: agents overview and their activity
      const tabsTxt = await p.$eval('#tabs', (e) => e.innerText);
      ok(/Agjentët/.test(tabsTxt) && /Aktiviteti i agjentëve/.test(tabsTxt), 'manager sees the Agents and Activity tabs');
      ok(await p.evaluate(() => (window.__rpcs || []).some((r) => r[0] === 'agent_log' && r[1].p_action === 'login')), 'panel login is recorded');
      ok(await p.evaluate(() => (window.__rpcs || []).some((r) => r[0] === 'agent_log' && r[1].p_action === 'view' && r[1].p_entity === 'booking_requests')), 'opening a booking is recorded');
      await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
      await p.click('#tabs [data-tab=agents]'); await p.waitForTimeout(200);
      const ag = await p.$eval('#tb', (e) => e.innerText);
      ok(/Altin/.test(ag) && /Menaxher/.test(ag) && /Sara/.test(ag) && /Ftesë në pritje/.test(ag), 'agents tab lists agents, the manager and pending invitations');
      await p.click('#tabs [data-tab=activity]'); await p.waitForTimeout(200);
      const act = await p.$eval('#tb', (e) => e.innerText);
      ok(/Anuloi/.test(act) && /BNVTEST01/.test(act) && /Telefoni i klientit/.test(act) && /Hyri në panel/.test(act), 'activity tab shows cancellations, changed fields and logins');
      ok(!errs.length, 'agent panel has no script errors ' + errs.join(' | '));
      await c.close();
    }
    // Trustpilot / Google: hidden until the links are set in the panel, then shown in the footer
    {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } }, MOCK_ADMIN);
      await c.addInitScript(() => { window.__MF = [{ id: 'v1', factor_type: 'totp', status: 'verified' }]; window.__mgr = false; });
      const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(BASE + 'admin.html'); await p.fill('#le', 'a@b.com'); await p.fill('#lp', 'pw'); await p.click('#login button[type=submit]');
      await p.waitForTimeout(300); await p.fill('#mfac', '123456'); await p.click('#mfa button[type=submit]'); await p.waitForTimeout(700);
      const t = await p.$eval('#tabs', (e) => e.innerText);
      ok(/Rezervimet/.test(t) && !/Agjentët/.test(t) && !/Aktiviteti/.test(t), 'an ordinary agent does not see the manager tabs');
      ok(await p.evaluate(() => !(window.__rpcs || []).some((r) => r[0] === 'agent_overview' || r[0] === 'agent_invites_list')), 'an ordinary agent does not load manager data');
      ok(!errs.length, 'ordinary agent panel has no script errors ' + errs.join(' | '));
      await c.close();
    }
    console.log('3b. Review links');
    for (const on of [false, true]) {
      const c = await ctx(b, { viewport: { width: 1280, height: 900 } });
      if (on) await c.addInitScript(() => { window.__rl = { trustpilot: 'https://www.trustpilot.com/review/bunavia.com', google: 'https://g.page/r/ABC123/review' }; });
      const p = await c.newPage(); await p.goto(BASE + 'index.html'); await p.waitForTimeout(1500);
      const st = await p.evaluate(() => [document.getElementById('frev').hidden, document.getElementById('frtp').getAttribute('href'), document.getElementById('frg').hidden]);
      if (on) ok(!st[0] && st[1] === 'https://www.trustpilot.com/review/bunavia.com' && !st[2], 'footer shows the Trustpilot and Google links once they are set');
      else ok(st[0], 'footer shows no review links before they are set');
      await c.close();
    }
    // 5. E-ticket on a small Android phone
    console.log('4. E-ticket');
    {
      const c = await ctx(b, { ...devices['Galaxy S9+'] }); const p = await c.newPage();
      await p.goto(BASE + 'eticket.html?demo=1'); await p.waitForTimeout(800);
      const w = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      ok(w[0] <= w[1] + 1, 'e-ticket fits a 320px phone');
      ok(await p.evaluate(() => /23 kg/.test(document.body.innerText)), 'e-ticket shows the checked bag weight');
      // Print / PDF: inside Facebook/WhatsApp-style app browsers a help window opens instead of a dead button
      {
        const c2 = await ctx(b, { ...devices['Galaxy S8'], userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A536B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/440.0]' });
        await c2.addInitScript(() => { window.__printed = 0; window.print = () => { window.__printed++; }; });
        const q = await c2.newPage(); await q.goto(BASE + 'eticket.html?demo=1'); await q.waitForTimeout(300); await q.click('#print'); await q.waitForTimeout(300);
        ok(await q.evaluate(() => document.getElementById('ph').open && !window.__printed), 'Print / PDF in an app browser shows how to open it in Chrome');
        await c2.close();
        const c3 = await ctx(b, { viewport: { width: 1280, height: 800 } });
        await c3.addInitScript(() => { window.__printed = 0; window.print = () => { window.__printed++; }; });
        const q3 = await c3.newPage(); await q3.goto(BASE + 'eticket.html?demo=1'); await q3.waitForTimeout(300); await q3.click('#print'); await q3.waitForTimeout(200);
        ok(await q3.evaluate(() => window.__printed === 1), 'Print / PDF on a computer opens the print window');
        const pdf = await q3.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
        ok((pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length === 1, 'e-ticket prints on one A4 page');
        await c3.close();
      }
      // The email version must also fit a 360px phone in mail apps that ignore styles
      for (const l of ['sq', 'en', 'de', 'fr']) {
        const q = await b.newPage({ viewport: { width: 360, height: 800 } });
        await q.route('**/*', (r) => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()));
        await q.goto(BASE + 'eticket.html?demo=1'); await q.waitForTimeout(300);
        const w2 = await q.evaluate((l) => { const d = BunaviaETicket.demo(); const body = BunaviaETicket.render(d, { lang: l, logo: 'eticket-logo.png', link: '#' }).replace(/^<style>[\s\S]*?<\/style>/, '');
          document.body.innerHTML = body; document.body.style.margin = '0'; return [document.documentElement.scrollWidth, innerWidth]; }, l);
        ok(w2[0] <= w2[1] + 1, `e-ticket email (${l}) fits 360px without styles (${w2[0]})`);
        await q.close();
      }
      await c.close();
    }
  } catch (e) { fails.push('test crashed: ' + e.message); console.log(e); }
  await b.close(); server.close();
  console.log(`\n${checks - fails.length}/${checks} checks passed.`);
  if (fails.length) { console.log('FAILED:\n- ' + fails.join('\n- ')); process.exit(1); }
})();
