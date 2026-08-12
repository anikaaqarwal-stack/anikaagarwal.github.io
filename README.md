# Anika Agarwal — Portfolio Website

An editorial, fashion-marketing-inspired personal portfolio for Anika Agarwal — marketing & analytics graduate (UNSW). Built with plain HTML, CSS and vanilla JavaScript so it can be hosted for free on GitHub Pages with no build step and no backend.

## Design direction (summary)

- **Feel:** editorial magazine × creative agency × personal brand. Not a template, not a resume site.
- **Palette:** warm stone paper (`#F3F0EA`), near-black ink (`#15130F`), and a single oxblood accent (`#6E2A2A`) — restrained, luxury, timeless. All colours are CSS variables in `css/style.css` under `:root` — change them there to restyle the whole site.
- **Type:** *Fraunces* (editorial serif, headlines), *Manrope* (clean sans, body/nav), *Space Mono* (labels, eyebrows, metadata — the "editorial caption" voice).
- **Signature device:** the "index" — work and navigation are presented as a numbered, magazine-style table of contents, with a floating image preview that follows the cursor when you hover a row (desktop only). It's the one recurring motif that ties Home, Work and the category pages together.
- **Motion:** understated — scroll reveals, image scale-on-hover, a slow marquee strip, a full-screen mobile menu. Everything respects `prefers-reduced-motion`.

## File structure

```
/
├── index.html                 Home
├── biography.html             Editorial "About" profile
├── skills.html                Skills & certifications
├── work.html                  Work landing (4 categories)
├── contact.html                Let's Connect
│
├── case-competitions/
│   ├── index.html              Category index
│   └── nespresso.html          Example case-study page (duplicate as a template)
│
├── brand-campaigns/
│   ├── index.html               Category index
│   └── frank-body.html          Example case-study page (duplicate as a template)
│
├── design/
│   └── index.html               Asymmetric gallery + lightbox
│
├── social-media/
│   └── index.html               Editorial gallery + lightbox
│
├── css/style.css               Entire design system (one file, CSS variables at the top)
├── js/script.js                Nav, mobile menu, scroll reveal, hover preview, lightbox
├── assets/images/              Placeholder images (replace with real work)
├── assets/icons/favicon.svg
└── README.md
```

## What's placeholder vs. real

Per your brief, **no achievements, results, clients or certifications have been invented.** Anywhere content is missing you'll see a clearly labelled placeholder, e.g. `[Add Project Image]`, `[Add Result]`, `[Add Certification Name]`. Search each file for `[Add` / `ADD ` to find every spot that needs your real content. The generated grey/stone `ADD IMAGE` graphics in `assets/images/` are stand-ins — replace them with your actual photography, screenshots and slides (keep filenames or update the `src`/`data-preview`/`data-lightbox` attributes in the HTML).

To add a new project:
- **Case competition or brand campaign:** duplicate `nespresso.html` or `frank-body.html`, rename it, fill in the content, then add a new `<a class="index-row">` entry to that category's `index.html` pointing to it.
- **Design or social media piece:** add a new `<figure class="gallery-item gallery-figure">` block to the relevant `index.html`, following the existing pattern.

## Running it locally

No build tools needed. Either:
- Open `index.html` directly in a browser, or
- Run a local server from the project root (recommended, avoids some relative-path quirks):
  ```
  python3 -m http.server 8000
  ```
  then visit `http://localhost:8000`.

---

## Deploying to GitHub Pages — step by step

You don't need to know Git in depth for this; the steps below are the exact clicks.

### 1. Create the GitHub repository

1. Go to [github.com](https://github.com) and sign in (create a free account first if you don't have one).
2. Click the **+** icon in the top-right corner → **New repository**.
3. Name it something like `anika-portfolio` (or `your-username.github.io` if you want it to be your primary GitHub Pages site with a shorter URL — see note below).
4. Set it to **Public**.
5. Do **not** tick "Add a README" (you already have one) — leave the repository empty.
6. Click **Create repository**.

> **Naming note:** if you name the repo exactly `your-github-username.github.io`, GitHub Pages will publish it at `https://your-github-username.github.io/` directly. Any other repo name (e.g. `anika-portfolio`) will publish at `https://your-github-username.github.io/anika-portfolio/`.

### 2. Add the files

**Option A — GitHub's website (no command line):**
1. On your new repository's page, click **uploading an existing file**.
2. Drag the entire contents of this project folder (all files and folders — `index.html`, `css/`, `js/`, `assets/`, etc.) into the upload area. Keep the folder structure intact.
3. Scroll down, add a commit message like "Initial site upload", and click **Commit changes**.

**Option B — Git command line (if you have Git installed):**
```bash
cd path/to/anika-portfolio
git init
git add .
git commit -m "Initial site upload"
git branch -M main
git remote add origin https://github.com/your-username/anika-portfolio.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. In your repository, go to **Settings** (top tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **main** and folder **/ (root)**, then click **Save**.
5. Wait 1–2 minutes. Refresh the Pages settings page — you'll see a banner: "Your site is live at `https://your-username.github.io/anika-portfolio/`". Click it to view your site.

### 4. Updating the site when you make changes

**Option A — GitHub's website:**
1. Navigate to the file you want to change in the repository.
2. Click the pencil (✏️) icon to edit it directly in the browser, or delete/re-upload it via **Add file → Upload files**.
3. Commit the change. GitHub Pages automatically rebuilds — changes usually appear live within a minute or two.

**Option B — Git command line:**
```bash
cd path/to/anika-portfolio
# make your edits locally, then:
git add .
git commit -m "Describe what you changed"
git push
```

### 5. Connecting a custom domain later

If you buy a domain (e.g. from Namecheap, GoDaddy, Google Domains, etc.):

1. In your domain registrar's DNS settings, add:
   - For a root domain (`anikaagarwal.com`): four **A records** pointing to GitHub's IP addresses:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - For a subdomain (`www.anikaagarwal.com`): a **CNAME record** pointing to `your-username.github.io`.
2. Back in your repository's **Settings → Pages**, under **Custom domain**, type your domain and click **Save**. GitHub will create a `CNAME` file in your repo automatically.
3. Tick **Enforce HTTPS** once it becomes available (can take a few hours after DNS propagates).
4. DNS changes can take anywhere from a few minutes to 24 hours to fully propagate.

---

## Notes

- The contact form on `contact.html` uses a `mailto:` submission (no backend, works entirely client-side) — this is intentional, since a real working form isn't possible on static GitHub Pages without a third-party service. If you'd like a proper form later (with validation and email delivery), a service like Formspree or Getform can be dropped in without changing the design.
- All images are referenced with descriptive `alt` text placeholders — update these alongside the images themselves for accessibility and SEO.
- The site has no external dependencies beyond Google Fonts — nothing to install, no `npm`, no build step.
