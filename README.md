# ⚽ Fanstrike – FIFA WC 2026 Prediction App

## Stack
- React 18 + Vite
- flagcdn.com for country flags
- Anthropic API (Claude) for live news
- Supabase (next step: user auth + leaderboard)

---

## Step 1 — Run Locally

```bash
npm install
npm run dev
```
Open http://localhost:5173 on your browser or Android (same WiFi).

---

## Step 2 — Deploy to Vercel (get a public URL)

### 2a. Push to GitHub
```bash
git init
git add .
git commit -m "Fanstrike v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fanstrike.git
git push -u origin main
```

### 2b. Deploy on Vercel
1. Go to https://vercel.com and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repo `fanstrike`
4. Leave all settings as default — Vercel auto-detects Vite
5. Click **Deploy**
6. You get a URL like: `https://fanstrike.vercel.app`

✅ Open that URL on your Android phone in Chrome — it works!

### 2c. Add to Android Home Screen (PWA)
1. Open `https://fanstrike.vercel.app` in Chrome on Android
2. Tap the 3-dot menu → "Add to Home screen"
3. It installs like a real app — no Play Store needed for testing!

---

## Step 3 — Google Play Store via TWA (Trusted Web Activity)

TWA wraps your Vercel web app as a real Android APK — fastest path to Google Play.

### Requirements
- Android Studio installed on your PC/Mac
- Google Play Developer account ($25 one-time at play.google.com/console)

### 3a. Install Bubblewrap (TWA tool)
```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://fanstrike.vercel.app/manifest.json
```

### 3b. Build APK
```bash
bubblewrap build
```
This generates `app-release-signed.apk`

### 3c. Upload to Google Play Console
1. Go to https://play.google.com/console
2. Create new app → "Fanstrike"
3. Upload the APK under **Internal Testing** first
4. Fill in: store listing, screenshots, privacy policy
5. Publish to **Production** when ready

### Privacy Policy (required)
Create a simple page at `https://fanstrike.vercel.app/privacy` with text:
> "Fanstrike does not collect personal data. No money or betting is involved."

---

## Next Steps (Week 2)
- [ ] Supabase auth (Google login)
- [ ] Real fixture data from football-data.org API
- [ ] Live leaderboard from Supabase
- [ ] AdSense ads on web
- [ ] Push notifications

## Environment Variables (when adding Supabase)
Create `.env.local`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```
