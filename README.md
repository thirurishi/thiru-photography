# THIRU Photography — website

## Put it online (one time, about 10 minutes)

### 1. GitHub
1. Go to github.com and sign in (username: thirurishi).
2. Click **+ → New repository**. Name: `thiru-photography`. Keep it **Public**. Click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Unzip this folder on your computer, open it, select **everything inside** (including the hidden `.pages.yml` file — on Mac press Cmd+Shift+. to show hidden files) and drag it into the GitHub page.
5. Click **Commit changes**.

### 2. Netlify
1. Go to app.netlify.com and sign in with GitHub.
2. **Add new site → Import an existing project → GitHub → thiru-photography**.
3. Leave build command empty, publish directory `.` and click **Deploy**.
4. **Site configuration → Change site name** → e.g. `thiruphotography` → your site is `thiruphotography.netlify.app`.

### 3. Upload panel (Pages CMS)
1. Go to app.pagescms.org and **Sign in with GitHub**.
2. Allow it access to the `thiru-photography` repository.
3. Open the repository. You'll see three sections in the menu:
   - **Albums (Selected Work)**
   - **Client reviews**
   - **Site settings**

## Adding a shoot (every time)
1. app.pagescms.org → your repo → **Albums (Selected Work)**
2. Click **Add an entry**
3. Album name (e.g. "Station F Hackathon"), category, place
4. **Photos** → drag in 5–15 photos (first one = cover)
5. **Save** → the site updates by itself in about a minute

Albums only appear on the site once they have at least one photo.

## Before uploading, export from Lightroom
- JPEG, quality 80, long edge 2000 px, sRGB
- Metadata: Copyright only (removes GPS)
- Simple file names: `stationf-hackathon-01.jpg`

## Site settings
- Hero photo (your cut-out PNG), About portrait
- Numbers: events covered, photos delivered, delivery hours
- Trusted by: client / event names (only with permission)

## Files
- `index.html` — the website (design and text)
- `content/albums.json`, `content/reviews.json`, `content/site.json` — edited by the upload panel
- `photos/` — uploaded photos
- `.pages.yml` — upload panel setup
- `netlify.toml` — hosting settings
