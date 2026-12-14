# SUVZO.IN — Digital Marketing & Creative Agency Website

A lightweight, fast-loading, single-page agency website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** for **SUVZO.IN** (Vijayawada & Hyderabad, India).

> **Tagline:** Create. Connect. Grow.  
> **Supporting Headline:** Creative Content. Powerful Branding. Digital Growth.

---

## Project Structure

```text
website/
├── index.html                  # Single-page markup, SEO metadata, legal modals
├── style.css                   # Editorial design system, laptop/mobile responsive grid, animations
├── script.js                   # Central configuration (Booking URL, Portfolio, Legal dates) & interactivity
├── vercel.json                 # Vercel clean URLs & security/cache headers
├── robots.txt                  # Search engine crawler configuration
├── .gitignore                  # Excludes OS/editor/temp files from GitHub
├── assets/
│   ├── icons/
│   │   ├── favicon.svg         # Browser tab favicon
│   │   └── suvzo-logo.png      # Header & Footer brand wordmark logo
│   ├── images/                 # Hero, About, Services & Portfolio showcase visuals
│   └── videos/                 # Optional local MP4/WebM reels & films
└── README.md                   # Customization, GitHub & Vercel deployment guide
```

---

## 1. Where to Insert Your Google Form Booking URL

Every booking button across the entire website (`BOOK A SERVICE`, all six `Book This Service` buttons, and `BOOK YOUR SERVICE`) is controlled from **one central variable** at the top of `script.js`:

1. Open `script.js`.
2. Locate line 18:
   ```js
   const GOOGLE_FORM_URL = "PASTE_YOUR_GOOGLE_FORM_LINK_HERE";
   ```
3. Replace the placeholder string with your live Google Form link, for example:
   ```js
   const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
   ```
4. Save `script.js`.

**Safety behaviour:** If `GOOGLE_FORM_URL` is empty or left as the placeholder string, clicking any booking button will **not** redirect visitors to a broken URL — instead, it opens a clean notice modal informing visitors that online booking is temporarily unavailable and providing your direct email (`suvzo.in@gmail.com`) and phone (`+91 73825 97341`). When a valid `https://` URL is set, clicking any booking button opens the Google Form in a new browser tab while keeping the SUVZO.IN website open.

---

## 2. How to Replace the Logo & Visual Assets

All asset paths are relative so the project works seamlessly both locally and after deployment.

### Replacing the Logo & Favicon
- **Header & Footer Logo:** Replace `assets/icons/suvzo-logo.png` with your updated logo using the same filename, **or** place a different filename inside `assets/icons/` and update the `<img src="assets/icons/suvzo-logo.png" ...>` tags inside `<header>` and `<footer>` in `index.html`.
- **Favicon:** Replace `assets/icons/favicon.svg` (or update the `<link rel="icon">` tags in `<head>` of `index.html`).

### Replacing Hero, About & Service Visuals
Replace the SVG/JPG files inside `assets/images/` or update their `src` attributes in `index.html`:
- Hero studio visual: `assets/images/hero-studio.svg`
- About editorial visual: `assets/images/about-editorial.svg`
- Service cards:
  - `assets/images/service-digital-marketing.svg`
  - `assets/images/service-reels.svg`
  - `assets/images/service-video-production.svg`
  - `assets/images/service-video-editing.svg`
  - `assets/images/service-branding.svg`
  - `assets/images/service-social-growth.svg`

---

## 3. How to Update Portfolio Images & Videos

Portfolio cards are configured cleanly inside the `PORTFOLIO_ITEMS` array in `script.js`.

1. Add your approved image files to `assets/images/` or compressed MP4/WebM clips to `assets/videos/`.
2. Open `script.js` and edit `PORTFOLIO_ITEMS`:
   - For **image projects**:
     ```js
     {
       id: "project-branding-01",
       category: "Branding",
       title: "Your Approved Project Title",
       format: "Brand Identity System",
       mediaType: "image",
       mediaUrl: "assets/images/your-project-image.jpg",
       posterUrl: "assets/images/your-project-image.jpg",
       aspectLabel: "Editorial 4:3",
       placeholderNote: "Short project description.",
       isPlaceholder: false
     }
     ```
   - For **video / reel projects**:
     ```js
     {
       id: "project-reel-01",
       category: "Reels",
       title: "Your Approved Reel Title",
       format: "9:16 Instagram Reel",
       mediaType: "video",
       mediaUrl: "assets/videos/your-reel.mp4",
       posterUrl: "assets/images/your-reel-poster.jpg",
       aspectLabel: "Vertical 9:16",
       placeholderNote: "Short production summary.",
       isPlaceholder: false
     }
     ```
3. Setting `isPlaceholder: false` automatically removes the `"Showcase Placeholder"` badge from that card.
4. Supported filter categories: `"Reels"`, `"Video Production"`, `"Branding"`, `"Social Media"`, `"Creative Campaigns"`.

*(Note: Also update the static `<noscript>` fallback markup inside `#portfolio-grid` in `index.html` if you change the default showcase images.)*

---

## 4. Legal Content (Terms & Conditions + Privacy Policy Draft)

- **Terms & Conditions (`#terms-modal` in `index.html`):** Opens from the footer `Terms & Conditions` link. Covers Clauses A–N. To update the visible `"Last Updated"` date, change `LEGAL_CONFIG.termsLastUpdated` in `script.js` (and the `<time class="js-terms-updated">` fallback in `index.html`).
- **Privacy Policy Draft (`#privacy-modal` in `index.html`):** Clearly marked as an **Editable Draft — Pending Owner Review & Legal Approval**. Before publishing as finalized legal copy, review every `[OWNER TO CONFIRM]` marker inside `#privacy-modal` in `index.html`, consult legal counsel if required, remove the draft banner, and update `LEGAL_CONFIG.privacyLastUpdated` in `script.js`.

---

## 5. Step-by-Step GitHub Upload Instructions

1. Create a new repository on [GitHub](https://github.com) (e.g., `suvzo-website`). Leave it empty (do not initialize with a README if pushing an existing folder).
2. Open Terminal inside this project folder (`website/`) and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SUVZO.IN agency website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/suvzo-website.git
   git push -u origin main
   ```
3. Refresh your GitHub repository page to verify `index.html`, `style.css`, `script.js`, `assets/`, and `README.md` are all present at the repository root.

---

## 6. Step-by-Step Vercel Deployment Instructions

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New... → Project**.
3. Select your `suvzo-website` repository and click **Import**.
4. Configure the project settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (default)
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty / `.`)*
5. Click **Deploy**. Vercel will publish the static site in seconds and provide a `.vercel.app` URL.
6. *(Optional)* To connect your custom domain (`suvzo.in`):
   - Go to **Project Settings → Domains** in Vercel.
   - Add `suvzo.in` and `www.suvzo.in`, then update the DNS records (`A` / `CNAME`) at your domain registrar as instructed by Vercel.

---

## Local Preview Before Deployment

Because this is a pure static site with zero build dependencies, you can preview it locally using any static server (for example `npx serve .` or `python3 -m http.server 8080` or `ruby -run -e httpd . -p 8080`) and open `http://localhost:8080` in your browser.
