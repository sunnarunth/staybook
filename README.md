# Staybook 🏡

**Digital guest handbook for Iceland guesthouses and short-term rentals.**

Guests scan a QR code on arrival and get instant access to WiFi passwords, hot tub instructions, northern lights tips, local recommendations, and more — no app download needed.

## Features

- 📱 **QR code access** — guests scan, no download required
- 🌍 **Multi-language** — translation support built in
- ♨️ **Iceland templates** — pre-built sections for geothermal heating, hot tubs, northern lights
- 📊 **Analytics** — track how many guests view your handbook
- ✏️ **Easy editing** — update content anytime from your dashboard

## Tech stack

- **Framework**: Next.js 15 (App Router)
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting started

### 1. Clone the repo

```bash
git clone https://github.com/sunnarunth/staybook.git
cd staybook
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Add environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Deploy

Deploy to [Vercel](https://vercel.com) in one click — connect your GitHub repo and add the two environment variables.

## Project structure

```
app/
  page.tsx              # Landing page
  auth/
    login/              # Sign in
    signup/             # Create account
  dashboard/
    page.tsx            # Properties list
    properties/
      new/              # Create property
      [id]/             # Edit property & sections
  g/
    [slug]/             # Guest-facing handbook view
lib/
  supabase.ts           # Browser Supabase client
  supabase-server.ts    # Server Supabase client
  utils.ts              # Helpers & icon/color maps
supabase/
  schema.sql            # Database schema
types/
  index.ts              # TypeScript types
```

## Demo

Visit `/g/demo` to see the guest view with sample Iceland content.

---

Built in Reykjavík 🇮🇸
