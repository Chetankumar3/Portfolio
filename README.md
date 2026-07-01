# Chetankumar S Majjagi — Portfolio

A dark-mode-first, systems-engineer portfolio built with **React + Vite**, **Tailwind CSS**, and **lucide-react**.

## Stack

| Tool | Purpose |
|---|---|
| React 18 + Vite | SPA framework & dev server |
| Tailwind CSS | Utility-first styling |
| lucide-react | Icon set |
| react-router-dom v6 | Client-side routing (`/` and `/resume`) |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env and fill in all your URLs

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

## Environment Variables

All external links are configured via `.env`. See `.env.example` for the full list.

| Variable | Description |
|---|---|
| `VITE_RESUME_PDF_URL` | Hosted PDF URL (Google Drive preview, S3, etc.) |
| `VITE_GITHUB_URL` | Your GitHub profile |
| `VITE_LINKEDIN_URL` | Your LinkedIn profile |
| `VITE_EMAIL_ADDRESS` | Contact email |
| `VITE_TRADEFORCES_VIDEO` | Tradeforces demo video URL |
| `VITE_TRADEFORCES_GITHUB` | Tradeforces GitHub repo |
| `VITE_PING_LIVE_DEMO` | Ping live demo URL |
| `VITE_PING_GITHUB` | Ping GitHub repo |
| `VITE_MAATI_LIVE_DEMO` | Maati live demo URL |
| `VITE_MAATI_GITHUB` | Maati GitHub repo |
| `VITE_ALLOCATION_GITHUB` | Allocation Engine GitHub repo |

## Project Structure

```
src/
├── App.jsx                    # Root with router, Navbar
├── main.jsx                   # Entry point
├── index.css                  # Tailwind imports + base styles
└── components/
    ├── Hero.jsx               # Typewriter hero + stat bar
    ├── Experience.jsx         # Work experience card
    ├── Projects.jsx           # Project cards grid
    ├── DevOps.jsx             # Infrastructure grid
    ├── CompetitiveProgramming.jsx  # CP stat cards + achievements
    └── ResumePage.jsx         # /resume route with iframe PDF viewer
```

## Sections

- **Hero** — Typewriter rotating skills, GitHub/LinkedIn/Email CTAs, system stats
- **Experience** — Forest Assistance Platform internship
- **Projects** — Tradeforces, Ping, Maati, Allocation Engine
- **DevOps** — Cloud, optimization, CI/CD, networking
- **Competitive Programming** — CF/LC/CC ratings + ICPC achievements
- **Resume** — Full-height PDF viewer at `/resume`

## Deployment

Works out of the box on **Vercel**, **Netlify**, or any static host.

For Vercel: add all `VITE_*` variables in the Environment Variables settings panel.
