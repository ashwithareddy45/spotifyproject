/**
 * Spotify Song Downloader
 * Uses RapidAPI's Spotify Downloader API
 *
 * ► HOW TO SET UP YOUR API KEY:
 *   1. Go to https://rapidapi.com/
 *   2. Search for "Spotify Downloader" (e.g. by Sigit Septia Arfian)
 *   3. Subscribe to the free tier
 *   4. Copy your X-RapidAPI-Key
 *   5. Paste it below replacing "YOUR_RAPIDAPI_KEY_HERE"
 */

const RAPIDAPI_KEY  = 'YOUR_RAPIDAPI_KEY_HERE';   // ← paste your key here
const RAPIDAPI_HOST = 'spotify-downloader9.p.rapidapi.com';

// ── Utility ──────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const show = el => { el.hidden = false; };
const hide = el => { el.hidden = true; };

function hint(msg, type = '') {
  const el = $('urlHint');
  el.textContent = msg;
  el.className = 'url-hint ' + type;
}

function isSpotifyTrackUrl(url) {
  return /^https:\/\/open\.spotify\.com\/track\/[A-Za-z0-9]+/.test(url.trim());
}

function msToTime(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2,'0')}`;
}

// ── State ────────────────────────────────────────────────────────────────────
let currentTrack = null;
let selectedQuality = '320';

// ── Quality buttons ──────────────────────────────────────────────────────────
document.querySelectorAll('.quality-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.quality-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedQuality = btn.dataset.quality;
  });
});

// ── Fetch track info ─────────────────────────────────────────────────────────
$('fetchBtn').addEventListener('click', fetchTrack);
$('spotifyUrl').addEventListener('keydown', e => { if (e.key === 'Enter') fetchTrack(); });

async function fetchTrack() {
  const url = $('spotifyUrl').value.trim();

  if (!url) { hint('Please paste a Spotify track link first.', 'error'); return; }
  if (!isSpotifyTrackUrl(url)) {
    hint('That doesn\'t look like a Spotify track URL. Try: https://open.spotify.com/track/...', 'error');
    return;
  }

  const btn = $('fetchBtn');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Fetching…';
  hint('Looking up track info…');
  hide($('trackCard'));
  hide($('downloadSection'));

  try {
    const response = await fetch(
      `https://${RAPIDAPI_HOST}/downloadSong?songId=${encodeURIComponent(url)}`,
      {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key':  RAPIDAPI_KEY,
          'X-RapidAPI-Host': RAPIDAPI_HOST,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    // Adapt to API response shape (field names may vary by API version)
    const track = data?.data || data;

    if (!track || (!track.title && !track.name)) {
      throw new Error('No track data returned. Check your API key or the URL.');
    }

    currentTrack = {
      title:       track.title      || track.name        || 'Unknown Title',
      artist:      track.artist     || track.artists?.[0]?.name || 'Unknown Artist',
      album:       track.album      || track.album_name  || '',
      duration:    track.duration_ms ? msToTime(track.duration_ms) : (track.duration || ''),
      image:       track.cover      || track.image       || track.thumbnail || '',
      popularity:  track.popularity || '',
      downloadUrl: track.download_url || track.downloadUrl || track.url || '',
    };

    renderTrack(currentTrack);
    hint('Track found! Choose quality and download.', 'success');

  } catch (err) {
    console.error(err);
    if (RAPIDAPI_KEY === 'YOUR_RAPIDAPI_KEY_HERE') {
      hint('⚠️ Please add your RapidAPI key in script.js before using this app.', 'error');
    } else {
      hint(`Error: ${err.message}`, 'error');
    }
  } finally {
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Fetch';
  }
}

function renderTrack(track) {
  $('trackName').textContent    = track.title;
  $('trackArtist').textContent  = track.artist;
  $('trackAlbum').textContent   = track.album;
  $('trackDuration').textContent = track.duration;
  if (track.image) $('trackArt').src = track.image;
  if (track.popularity) $('trackPopularity').textContent = `🔥 ${track.popularity}% popular`;
  show($('trackCard'));
  show($('downloadSection'));
}

// ── Download ─────────────────────────────────────────────────────────────────
$('downloadBtn').addEventListener('click', async () => {
  if (!currentTrack) return;

  if (!currentTrack.downloadUrl) {
    alert('⚠️ No direct download URL was returned by the API for this track.\nThis may be a limitation of the free API tier.');
    return;
  }

  const btn = $('downloadBtn');
  btn.disabled = true;
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg> Preparing…`;

  try {
    // Trigger browser download
    const a   = document.createElement('a');
    a.href     = currentTrack.downloadUrl;
    a.download = `${currentTrack.artist} - ${currentTrack.title} [${selectedQuality}kbps].mp3`;
    a.target   = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    hint('✅ Download started! Check your downloads folder.', 'success');
  } catch (err) {
    hint('Download failed. Try right-clicking the link.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3v13M6 11l6 6 6-6M3 20h18"/></svg> Download Track`;
  }
});
