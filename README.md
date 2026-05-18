# Lohana Skin Care Clinic — Next.js Website

A full-featured clinic website built with **Next.js 14**, **Tailwind CSS**, and **Supabase** (PostgreSQL).

## Pages
- `/` — Home (hero, services preview, testimonials, CTA)
- `/services` — All treatments with pricing
- `/book` — Appointment booking form (saves to Supabase)
- `/about` — Team & clinic story
- `/contact` — Contact form + clinic info
- `/blog` — Skin care articles

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond + DM Sans (Google Fonts)

---

## Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Add your logo
Copy `lohana_logo.jpeg` to `/public/logo.png`

### 3. Set up Supabase
1. Go to [supabase.com](https://supabase.com) → create a free account
2. Create a new project
3. Go to **SQL Editor** → paste contents of `supabase-schema.sql` → Run
4. Go to **Project Settings → API** → copy your URL and anon key

### 4. Configure environment variables
```bash
cp .env.local.example .env.local
```
Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 5. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 6. Build for production
```bash
npm run build
npm start
```

---

## API Routes
- `POST /api/appointments` — Create new appointment
- `GET /api/appointments` — List all appointments (for admin use)

## Database Schema
See `supabase-schema.sql` for the full schema.

```
appointments
  id          uuid (primary key)
  name        text
  email       text
  phone       text
  service     text
  date        date
  time        text
  message     text (optional)
  created_at  timestamptz
```

---

## Customization
- **Colors**: Edit `app/globals.css` CSS variables (`--brand`, `--brand-light`, `--brand-dark`)
- **Services**: Edit `app/services/page.tsx` services array
- **Team**: Edit `app/about/page.tsx` team array
- **Contact Info**: Edit `components/Footer.tsx` and `app/contact/page.tsx`
- **Blog Posts**: Edit `app/blog/page.tsx` posts array

## Deployment
Deploy to **Vercel** (recommended):
1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!
