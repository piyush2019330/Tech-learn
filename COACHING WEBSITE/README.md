# COACHING WEBSITE (Tech Learn) - saaf naya folder

Folder ki banawat (Vercel ko yahi chahiye):
- `public/index.html`  -> aapki website
- `api/`               -> backend (forms, login, admin)
- `vercel.json`        -> Vercel ko batata hai ki website `public` folder mein hai (isse 404 nahi aata)
- `supabase.sql`       -> database banane ke liye (Supabase mein ek baar Run kijiye)
- `scripts/check-live.js` -> live website ko test karta hai

## Naya folder lagana (purana hataakar)
1. Purana folder `Documents/COACHING WEBSITE/clude webiste/COACHING WEBSITE` Trash mein daal dijiye.
2. Is naye "COACHING WEBSITE" folder ko `Documents/COACHING WEBSITE/clude webiste/` ke andar paste kijiye.
3. Terminal:
```
cd "/Users/piyushdata/Documents/COACHING WEBSITE/clude webiste/COACHING WEBSITE"
npx vercel login
npx vercel --prod
```
Sawal aaye to: Link to existing project? **Yes** -> `tech-learn` chuniye. Baaki sab par Enter.
4. https://tech-learn-ochre.vercel.app kholkar Cmd + Shift + R dabaiye.

## Aage update karne ke liye
Naya `index.html` ko `public` folder mein purani ki jagah rakhiye, phir `npx vercel --prod` chalaiye (ya `Update Website.command`).

## Forms aur login ke liye (Supabase)
Vercel -> project -> Settings -> Environment Variables mein ye 5 daaliye, phir Redeploy:
SUPABASE_URL, SUPABASE_SERVICE_KEY, ADMIN_USERNAME, ADMIN_PASSWORD, SESSION_SECRET
(Supabase ke SQL Editor mein `supabase.sql` ka text ek baar Run kijiye.)

## Live test
```
node scripts/check-live.js https://tech-learn-ochre.vercel.app AapkaAdminPassword
```
