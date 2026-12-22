# Vikas Choudhary — Developer Portfolio

A clean, Apple-inspired **Liquid Glass** personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide Icons.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (light & dark monochrome Liquid Glass theme)
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Project Structure

```text
portfolio/
├── public/
│   ├── _redirects              # Cloudflare Pages SPA fallback routing
│   ├── favicon.svg             # Minimalist monochrome VC emblem
│   ├── og-image.svg            # Social sharing preview card
│   ├── robots.txt              # Search crawler directives
│   └── images/                 # Place profile photo & project screenshots here
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── JourneySection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   └── WhatIBuildSection.tsx
│   │   └── ui/
│   │       ├── CustomCursor.tsx
│   │       ├── LiquidGlassCard.tsx
│   │       ├── ProjectPreviewPlaceholder.tsx
│   │       └── ScrollProgress.tsx
│   ├── context/
│   │   ├── RouterContext.tsx   # Client-side routes (/, /projects/:slug, 404)
│   │   └── ThemeContext.tsx    # Dark/Light theme toggle & persistence
│   ├── data/
│   │   ├── journey.ts          # Timeline milestones
│   │   ├── profile.ts          # Personal info, social links, form endpoint
│   │   ├── projects.ts         # Featured projects & detail pages
│   │   └── skills.ts           # Categorized skills & focus areas
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── ProjectDetailPage.tsx
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html                  # SEO, Open Graph & Twitter metadata
├── package.json
├── tsconfig.json
├── vercel.json                 # Vercel SPA rewrites & security headers
└── vite.config.ts
```

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check TypeScript
npm run typecheck

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

## Updating Your Information Before Publishing

1. **Profile Photo:** Place your photo at `public/images/profile.jpg` and update `profileImageUrl: '/images/profile.jpg'` in `src/data/profile.ts`.
2. **Email & Social Links:** Fill in `SOCIAL_CHANNELS` inside `src/data/profile.ts` (Email, GitHub, LinkedIn, Instagram).
3. **Contact Form Delivery (Optional Free Setup):** Create a free form on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and set `contactFormEndpoint` in `src/data/profile.ts`.
4. **Projects & Screenshots:** Add project images inside `public/images/` and update `screenshotUrl`, `githubUrl`, `liveUrl`, and `status` in `src/data/projects.ts`.

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio website build"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Free Deployment

### Option A: Vercel (Recommended)

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and select your portfolio repository.
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**. `vercel.json` is already configured for `/projects/:slug` routes and 404 handling.
5. **Custom Domain:** In Vercel Project → **Settings → Domains**, add your domain (e.g. `vikaschoudhary.dev`) and follow the DNS `A` / `CNAME` record instructions.

### Option B: Cloudflare Pages

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your portfolio repository.
3. Set **Framework preset** to `Vite`, **Build command** to `npm run build`, and **Build output directory** to `dist`.
4. Click **Save and Deploy**. `public/_redirects` is already included so `/projects/:slug` deep links work properly.
5. **Custom Domain:** Open your Pages project → **Custom domains → Set up a custom domain**.

## Admin panel

All site content lives in `src/data/content.json`. Open `/admin.html` on the
deployed site to edit it from your phone or computer:

1. Create a GitHub fine-grained personal access token
   (github.com/settings/personal-access-tokens/new) with repository access
   limited to this repository and **Contents: Read and write** permission.
2. Paste the token into the admin panel. It is kept only in your browser
   session and is sent only to `api.github.com`.
3. Edit, press **Save & Publish**. The panel commits `content.json` to
   `main`, and the hosting (Vercel/Cloudflare) redeploys the site
   automatically in a minute or two.

Never commit the token to the repository.
