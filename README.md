# BioDx Guide 🧬

**Intelligent Diagnostic Insights Platform**

BioDx Guide is a professional health-tech web application that helps users understand their symptom patterns, identify possible health risks, and receive guided recommendations for diagnostic tests — powered by AI and a biomedical knowledge base.

> ⚠️ **Medical Disclaimer:** BioDx Guide provides health insights and educational information only — not medical diagnoses. Always consult a qualified healthcare professional.

---

## Features

- 🔍 **Symptom Intelligence Engine** — 100+ symptoms across 9 body systems with real-time analysis
- 🧬 **Biological Explanation Engine** — Explains immune responses, inflammation, infection pathways
- 🧪 **Diagnostic Test Recommender** — Prioritized test suggestions (CBC, CRP, cultures, imaging)
- 📊 **Health Risk Dashboard** — Visual risk gauge with differential diagnosis
- 💬 **AI Health Guide** — Claude-powered chat with medical context
- 🏥 **Hospital Finder** *(Pro)* — GPS-based nearest hospitals with specialist matching
- 📈 **Health Tracker** — Trend charts for temperature, sleep, lab results
- ⭐ **Freemium Model** — Free tier + Pro upgrade at $9/mo

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v3 + shadcn/ui |
| Icons | Lucide React |
| AI | Anthropic Claude API |
| Testing | Vitest + Playwright |
| Deploy | Vercel |

---

## Getting Started

### Prerequisites
- Node.js 18+
- An Anthropic API key (for AI chat feature)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/biodx-guide.git
cd biodx-guide

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your VITE_ANTHROPIC_API_KEY to .env.local

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env.local` file:

```env
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> **Note:** In production, proxy API calls through a backend to protect your key. Never expose API keys in client-side code in a real deployment.

---

## Project Structure

```
biodx-guide/
├── src/
│   ├── components/
│   │   ├── ui/            # shadcn/ui base components
│   │   ├── layout/        # Sidebar, TopBar, AppShell
│   │   ├── pages/         # Dashboard, Checker, Results, Hospitals, Chat, Tracker
│   │   └── features/      # LivePreview, DiagnosisList, TestCards, BioAccordion
│   ├── data/
│   │   ├── symptoms.ts    # 100+ symptom database by body system
│   │   ├── diagnoses.ts   # Differential diagnosis knowledge base
│   │   └── hospitals.ts   # Hospital/clinic database
│   ├── hooks/
│   │   ├── useSymptomAnalysis.ts
│   │   └── useChat.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── favicon.svg
├── e2e/                   # Playwright tests
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Deployment on Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/biodx-guide)

### Manual deploy

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variable: `VITE_ANTHROPIC_API_KEY`
7. Deploy!

---

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # Lint with ESLint
npm run test       # Run unit tests (Vitest)
npm run test:e2e   # Run E2E tests (Playwright)
```

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Burgundy | `#7B0020` | Primary brand color |
| Burgundy Deep | `#5A0016` | Hover states |
| Sage | `#7A9B6A` | Success / low risk |
| Gold | `#C9973A` | Warnings / moderate risk |
| Beige | `#F8F4F0` | Page background |

---

## License

MIT © 2026 BioDx Guide
