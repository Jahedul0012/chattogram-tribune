# Chattogram Tribune — Voice of the Port City

**Chattogram Tribune** (`chattogram-tribune.com`) is a full-stack English-language news portal for Chattogram, Bangladesh, built with **Next.js 14 (App Router)**, **Tailwind CSS**, **MongoDB (Mongoose)**, and **ImgBB** image uploads.

## Features

- **Classic Broadsheet Design**: Centred 1280px white newspaper layout, bold black serif headlines, red (`#E11D2E`) accents, sticky compact scroll bar with `CT` monogram, and dark charcoal 3-column footer.
- **Multi-Page App Router Architecture**:
  - `/` — Homepage with `LATEST` ticker, 3-column hero, "Port City at a Glance", Latest/Popular tabs, 3-card highlight row, "News in Your Area" district selector, and 11 news sections.
  - `/category/[slug]` — Dedicated section pages with breadcrumbs, lead story, Most Read sidebar, and story grid.
  - `/article/[slug]` — Full article page with headline, dek, byline, large photo with caption directly under the headline, full body, and related stories.
  - `/search` — Keyword, district, and section search.
  - `/epaper` — Broadsheet digital front-page edition.
  - `/about` & `/contact` — Newsroom info and contact form.
  - `/admin` — Newsroom Admin CMS for Articles, Categories, Image Uploads, and Site Settings.
- **Demo Mode Out of the Box**: Runs immediately with 36 realistic sample Chattogram stories even when `MONGODB_URI` is empty (admin edits stay in server memory in demo mode).

---

## Running Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
(On Windows PowerShell: `Copy-Item .env.example .env.local`)

Open `.env.local` and fill in your values:
```env
MONGODB_URI=your_mongodb_connection_string
IMGBB_API_KEY=your_imgbb_api_key
ADMIN_USER=admin
ADMIN_PASS=your_strong_password
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Notes:**
> - **Default Admin Login**: If `ADMIN_USER` / `ADMIN_PASS` are left empty, the admin panel defaults to `admin` / `admin123`. Always set strong credentials in production.
> - **Demo Mode**: If `MONGODB_URI` is left empty, the site runs on built-in sample data and admin changes are stored in memory only.
> - **Image Uploads**: If `IMGBB_API_KEY` is left empty, uploaded images are saved locally to `public/uploads/` with a clear notice in the admin panel.

### 3. Seed MongoDB (optional, when `MONGODB_URI` is set)
```bash
npm run seed
```
This populates the categories, 36 sample Chattogram articles, and default site settings into your MongoDB database.

### 4. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin).

### 5. Production build & start
```bash
npm run build
npm run start
```

---

## Deploying to Vercel (`chattogram-tribune.com`)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Chattogram Tribune"
git branch -M main
git remote add origin https://github.com/<your-username>/chattogram-tribune.git
git push -u origin main
```
*(Ensure `.env` and `.env.local` are never committed — they are listed in `.gitignore`.)*

### 2. Import into Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Under **Environment Variables**, add the same keys from `.env.example`:
   - `MONGODB_URI` (MongoDB Atlas connection string — whitelist `0.0.0.0/0` in MongoDB Atlas Network Access for Vercel)
   - `IMGBB_API_KEY` (required on Vercel for persistent image uploads)
   - `ADMIN_USER`
   - `ADMIN_PASS`
   - `NEXT_PUBLIC_SITE_URL=https://chattogram-tribune.com`
3. Click **Deploy**.

### 3. Add Domain `chattogram-tribune.com` in Vercel
1. Open your project in Vercel → **Settings** → **Domains**.
2. Add `chattogram-tribune.com` (and optionally `www.chattogram-tribune.com`, redirected to the apex domain).
3. Vercel will display the required DNS records (`A` record and `CNAME` record).

### 4. Point Wix DNS to Vercel
If `chattogram-tribune.com` is registered or managed in **Wix**:
1. Log in to your Wix account → **Domains** → select `chattogram-tribune.com` → **Manage DNS Records**.
2. **A (Host) Record** for root domain (`@` / `chattogram-tribune.com`):
   - Point to Vercel's IP address shown in the Vercel Domains screen (typically `76.76.21.21`).
   - Remove any conflicting Wix A records on `@`.
3. **CNAME Record** for `www`:
   - Host: `www`
   - Points to: `cname.vercel-dns.com`
4. Save changes. DNS propagation typically takes 15 minutes to a few hours, after which Vercel automatically provisions SSL (HTTPS).

---

## API Endpoints

| Endpoint | Methods | Description |
|---|---|---|
| `/api/health` | `GET` | Health check (`{ ok: true, version: "1.0.0" }`) |
| `/api/articles` | `GET`, `POST` | List or create articles |
| `/api/articles/[id]` | `GET`, `PUT`, `DELETE` | Fetch, update, or delete an article |
| `/api/categories` | `GET`, `POST`, `DELETE` | List, create, or delete categories |
| `/api/settings` | `GET`, `PUT` | Read or update site settings |
| `/api/upload` | `POST` | Upload image to ImgBB (or `public/uploads/` fallback) |
| `/api/admin/login` | `GET`, `POST` | Check session or log in to admin |
| `/api/admin/logout` | `POST` | Log out of admin |
