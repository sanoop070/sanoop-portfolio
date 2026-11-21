# Sanoop K Vinu — Engineering Portfolio

An artisanal, high-craft personal portfolio web application for **Sanoop K Vinu** (AI/ML Engineer & Full-Stack Systems Designer). Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling.

Features an engineering notebook aesthetic combining warm archival ruled paper, taped Polaroids, interlocking jigsaw skill badges, sticky manila folder stacking cards, a 2D retro arcade playground with 5 built-in games, and an interactive 2-step contact legal pad.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** Next.js 16 (App Router, Turbopack, SSG static pre-rendering)
- **Language:** TypeScript 5 (Strict type checking)
- **Styling:** Tailwind CSS 4 with custom neo-brutalist engineering notebook design system
- **Motion & Physics:** Framer Motion (`framer-motion`) springs, layout transitions & draggable canvas
- **Smooth Scrolling:** Lenis (`lenis`) inertial scrolling provider
- **Icons:** Lucide React + custom inline SVG vector assets
- **Form Dispatch:** Web3Forms API integration with automatic fallback & canvas confetti

---

## 🎨 Visual & Design System

- **Archival Paper Canvas:** `#FAF9F6` with subtle 32px repeating horizontal ruled notebook lines (`#E8E6DF`)
- **Primary Ink:** `#111111` with hard offset shadows (`4px 4px 0px #111111` & `8px 8px 0px #111111`)
- **Signature Yellow:** `#FFD43B` (interactive pills, caution ribbon & legal notepad)
- **Structural Accents:** Cobalt Blue (`#2563EB`), Safety Orange (`#FF5500`), Soft Mint (`#A7F3D0`), Blush Pink (`#FBCFE8`)
- **Typography:**
  - Display: `Bebas Neue` / `Anton`
  - Body & UI: `Plus Jakarta Sans`
  - Handwritten Annotations: `Caveat`

---

## 🚀 Key Modules & Pages

1. **Hero Section (`/`):**
   - `<KineticScrambleTitle text="SANOOP" />` with randomized uppercase glyphs cycling for 650ms before locking
   - Angled `-4.5deg` vibrant safety yellow ribbon running an infinite marquee interrupted by the circular `SV` monogram
   - Floating tilted badges (*"BUILT FOR SCALE"* and *"SWEAT THE DETAILS"*) with shutter hover reveals
   - Ruled paper curtain page transition wipe typing `"Oh, hello"`

2. **About & Jigsaw Skills:**
   - Interlocking jigsaw puzzle badges with tabs & slots for `PyTorch & Deep Learning`, `Federated Learning`, `NLP & LLM Agents`, `FastAPI & SQLAlchemy`, `Python / Java / JS`, `Docker & AWS`
   - Flanked by tilted taped Polaroid frames with handwritten notes

3. **Featured Works — Sticky Stacking Manila Cards:**
   - **PROJECT 01 (Cobalt Blue):** Federated Learning for Healthcare (Distributed privacy-preserving ML pipeline)
   - **PROJECT 02 (Warm Yellow):** Exoplanet Detection & Classification (Kepler/TESS light-curve pipeline)
   - **PROJECT 03 (Charcoal Ink):** ApplyPilot — AI Resume & Job Matcher (FastAPI + Groq LLM, 92.59% accuracy)

4. **Case Studies (`/works` & `/works/[slug]`):**
   - 2-column chamfered folder grid with taped sticky-note metadata, architecture breakdowns, and empirical benchmark cards

5. **Credentials & Background (`/about`):**
   - Left sticky section pills (`BIO`, `EDUCATION`, `CERTIFICATIONS`, `LEADERSHIP`) with hand-drawn SVG marker underlines
   - B.E. Computer Science & Engineering at East Point College of Engineering & Technology under VTU
   - Columbia University & IBM professional certifications
   - Hackathon organizer and college fest photography head

6. **Interactive 2D Retro Arcade Playground (`/playground`):**
   - Draggable physics cabinet enabled via Framer Motion with pastel tape labels:
     1. **Snake** (Terminal green grid with food & score tracking)
     2. **Dino Run** (Vector obstacle runner with jump physics)
     3. **Flappy Bird** (Gravity physics tap game with pipes)
     4. **Tetris** (10x20 matrix block drop puzzle with line clears)
     5. **Pac-Man** (Labyrinth maze with dots and ghost chase)

7. **Interactive 2-Step Contact Legal Notepad (`/contact`):**
   - Yellow legal pad with crisp ink borders and tape strips
   - Step 1: Select inquiry classification
   - Step 2: Name, email, and message inputs
   - Submit action triggers a satisfying visual rubber stamp (*"MESSAGE SENT!"*) with confetti and Web3Forms dispatch

---

## 💻 Local Development

```bash
# 1. Clone repository
git clone https://github.com/sanoop070/sanoop-portfolio.git
cd sanoop-portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional)
cp .env.example .env.local

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

---

## 🚢 Zero-Cost Production Deployment on Vercel

The application is pre-configured for instant zero-friction deployment to Vercel:

1. Push your repository to GitHub (`github.com/sanoop070/sanoop-portfolio`).
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import the `sanoop-portfolio` repository.
4. Next.js will be automatically detected with optimal settings.
5. (Optional) Add your `NEXT_PUBLIC_WEB3FORMS_KEY` in Environment Variables.
6. Click **Deploy**. Your portfolio will be live globally in under 60 seconds with SSL and edge CDN caching.

---

© 2026 Sanoop K Vinu. Handcrafted with precision.
