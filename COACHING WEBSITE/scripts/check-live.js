// Tests your LIVE website and tells you in simple words what is working and what is not.
// Usage: node scripts/check-live.js https://your-site.vercel.app [adminPassword] [adminUsername]
const base = (process.argv[2] || '').replace(/\/+$/, '');
const pass = process.argv[3] || '';
const user = process.argv[4] || 'admin';
if (!/^https?:\/\//.test(base)) { console.log('Use: node scripts/check-live.js https://your-site.vercel.app [adminPassword] [adminUsername]'); process.exit(1); }

let bad = 0;
const say = (ok, msg, hint) => { console.log((ok ? '  PASS  ' : '  FAIL  ') + msg); if (!ok) { bad++; if (hint) console.log('        -> ' + hint); } };
async function call(p, opt) {
  try {
    const r = await fetch(base + p, opt);
    const t = await r.text(); let d = null; try { d = JSON.parse(t); } catch (e) {}
    return { s: r.status, d, t };
  } catch (e) { return { s: 0, d: null, t: String(e.message) }; }
}
const post = (p, b) => call(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });

(async () => {
  console.log('\nChecking ' + base + '\n');
  let r = await call('/');
  if (r.s === 0) {
    console.log('  FAIL  Is address tak connect nahi ho paya: ' + r.t);
    console.log('        -> URL sahi likha hai? (https://... poora). Internet chal raha hai? Vercel mein deployment "Ready" hai?\n');
    process.exit(1);
  }
  say(r.s === 200 && /Tech Learn/.test(r.t), 'Website khul rahi hai', r.s === 404 ? 'index.html GitHub ke sabse upar (root) nahi hai. Vercel Settings -> General -> Root Directory dekhiye.' : 'Website nahi khuli (status ' + r.s + '). Vercel deployment "Ready" hai ya nahi dekhiye.');

  r = await call('/api/reviews');
  if (r.s === 404) say(false, 'Backend (api folder) mila', 'api folder deploy nahi hua. GitHub par check kijiye: api folder ke andar admin folder aur saari .js files hain?');
  else if (r.s === 200 && r.d && Array.isArray(r.d.reviews)) say(true, 'Backend aur database jud gaye (reviews: ' + r.d.reviews.length + ')');
  else say(false, 'Backend database se nahi jud raha (status ' + r.s + ')', 'Vercel mein SUPABASE_URL aur SUPABASE_SERVICE_KEY sahi hain? Supabase mein database/supabase.sql Run kiya tha? Variable badalne ke baad Redeploy zaroor kijiye.');

  r = await post('/api/login', { role: 'admin', username: user, password: 'wrong-password-test' });
  if (r.s === 401) say(true, 'Admin login service chal rahi hai');
  else say(false, 'Admin login service (status ' + r.s + ')', 'Vercel mein ADMIN_PASSWORD aur SESSION_SECRET (kam se kam 32 characters) add kijiye, phir Redeploy.');

  if (pass) {
    r = await post('/api/login', { role: 'admin', username: user, password: pass });
    say(r.s === 200 && r.d && r.d.token, 'Aapke admin username/password se login ho gaya', 'Password match nahi hua. Vercel ke ADMIN_USERNAME / ADMIN_PASSWORD wahi hain jo aapne yahan diye? Badalne ke baad Redeploy kijiye.');
    if (r.s === 200 && r.d && r.d.token) {
      const t = r.d.token;
      const s = await call('/api/admin/enquiries', { headers: { Authorization: 'Bearer ' + t } });
      say(s.s === 200, 'Admin panel ka data load ho raha hai', 'Admin API fail hui. Supabase tables ban gaye? (database/supabase.sql Run karna zaroori hai)');
    }
  } else console.log('  (Admin password nahi diya, isliye admin login ka asli test skip hua)');

  console.log(bad ? '\n' + bad + ' cheez theek karni hai. Upar "->" wali line dekhiye.\n' : '\nSab theek hai. Aapki website poori tarah live hai.\n');
  process.exit(bad ? 1 : 0);
})();
