# Altamash Zahid — Portfolio
Link : https://altamashzahid.github.io/My-portfolio/

Editorial, numbered-section developer portfolio. Next.js (App Router) + TypeScript + Tailwind CSS, exported as a static site for GitHub Pages.

**All content is in [`data/portfolio.ts`](data/portfolio.ts).** Edit text, projects, links and skills there; you never need to touch the components. Search it for `[` or `TODO` to find remaining placeholders.

## File tree

```
portfolio/
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages on push to main
├── app/
│   ├── layout.tsx                 # Fonts, SEO/OG/Twitter metadata, theme bootstrap, skip link
│   ├── page.tsx                   # Section order + JSON-LD
│   ├── globals.css                # Theme tokens (light/dark), buttons, tags, reveal motion
│   ├── og.png/route.tsx           # Generates the 1200×630 social card at build time
│   ├── robots.ts · sitemap.ts
├── components/
│   ├── Nav.tsx                    # Sticky nav, active-section highlight, mobile menu
│   ├── Hero.tsx · About.tsx · Experience.tsx · Leadership.tsx
│   ├── Projects.tsx               # Interactive switcher (tabs, ←/→ keys, prev/next)
│   ├── Skills.tsx · Contact.tsx · Footer.tsx
│   ├── Loader.tsx · ThemeToggle.tsx · Reveal.tsx · Section.tsx
│   └── Icons.tsx · Logo.tsx · Tags.tsx · SocialLinks.tsx
├── data/portfolio.ts              # ← all editable content
├── lib/asset.ts                   # basePath-aware /public URLs
├── public/
│   ├── avatar.svg                 # placeholder avatar (also the favicon)
│   ├── logos/*.svg                # placeholder logos
│   ├── resume.pdf
│   └── .nojekyll
├── next.config.mjs · tailwind.config.ts · postcss.config.mjs · tsconfig.json · package.json
```

## Run locally

Requires Node 18.18+ (20 LTS recommended).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export into ./out
npm run preview      # serve ./out to check the production build
```

## Deploy to GitHub Pages (username.github.io)

1. Create a **public** repo named exactly `AltamashZahid.github.io` on GitHub (empty, no README).
2. From this `portfolio/` folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/AltamashZahid/AltamashZahid.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The `Deploy to GitHub Pages` workflow runs on every push to `main` (watch it under the **Actions** tab). When it's green, the site is live at `https://altamashzahid.github.io`.

### Deploying from a project repo instead

Any other repo name works too, e.g. `github.com/AltamashZahid/My-portfolio` → `https://altamashzahid.github.io/My-portfolio/`. The workflow derives the base path from the repo name automatically, and `site.url` follows it, so nothing needs editing. To build a project-repo version locally: `NEXT_PUBLIC_BASE_PATH=/My-portfolio npm run build`.

### Custom domain (optional)

Add a `public/CNAME` file containing your domain, set the DNS records GitHub shows under **Settings → Pages**, and update `site.url`.

## Customising

- **Avatar / favicon:** put your photo in `public/` (e.g. `avatar.jpg`, square, ~400×400) and set `site.avatar: "/avatar.jpg"`.
- **Logos:** replace the files in `public/logos/` (keep the names, or update the paths in the data file). Square PNG/SVG works best.
- **Resume:** overwrite `public/resume.pdf`.
- **Accent colour:** change `--accent` in `app/globals.css` (one value for light, one for dark).
- **Fonts:** change the `next/font/google` imports in `app/layout.tsx`.
- **Add a project / role:** copy an object in the `projects` / `leadership` array. Numbering and the `01 / 0N` counter update automatically.
