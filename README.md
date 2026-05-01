# QSkill Internship – Slab 1 (Basic Web Development)

## 📁 Project Structure

```
slab1/
├── login-form/
│   ├── index.html    – Login form UI
│   ├── style.css     – Styles
│   └── script.js     – Validation logic
│
└── spotify-downloader/
    ├── index.html    – Downloader UI
    ├── style.css     – Styles
    └── script.js     – RapidAPI integration
```

---

## Project 1 – Login Form

**Features:**
- Full Name, Email, Password, Confirm Password fields
- Real-time validation on blur and on edit
- Password strength checks (min 8 chars, uppercase, number)
- Password visibility toggle
- Alerts on success and on errors
- Smooth animations and modern dark UI

**How to run:**
Open `login-form/index.html` in any browser — no server needed.

---

## Project 2 – Spotify Song Downloader

**Features:**
- Paste any Spotify track URL
- Fetches track info via RapidAPI (title, artist, album, cover, duration)
- Quality selector: 128 / 256 / 320 kbps / FLAC
- One-click download

**⚠️ Setup required (RapidAPI key):**
1. Go to https://rapidapi.com/
2. Search **"Spotify Downloader"** (e.g. by Sigit Septia Arfian)
3. Subscribe to the **free tier**
4. Copy your **X-RapidAPI-Key**
5. Open `spotify-downloader/script.js`
6. Replace `YOUR_RAPIDAPI_KEY_HERE` on line 13 with your actual key

**How to run:**
Open `spotify-downloader/index.html` in any browser.
> Note: Because the app makes API requests, you may need to open it via a local server
> (e.g. VS Code Live Server extension or `npx serve .`) to avoid CORS issues.

---

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- Google Fonts (loaded via CDN)
- RapidAPI (Spotify Downloader endpoint)

---

*QSkill Basic Web Development Internship | April – May 2026*
