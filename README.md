# Shaik Mohammed Azhar — Portfolio Website

A premium, production-grade portfolio website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** principles.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm / yarn / pnpm

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
azhar-portfolio/
├── app/
│   ├── layout.tsx        # Root layout with SEO metadata
│   ├── page.tsx          # Main page composition
│   └── globals.css       # Global styles & design tokens
├── components/
│   ├── ui/
│   │   ├── Badge.tsx     # Badge component
│   │   └── SectionHeader.tsx
│   └── sections/
│       ├── Navbar.tsx    # Sticky navigation
│       ├── Hero.tsx      # Hero with typewriter + profile photo
│       ├── About.tsx     # About + Why Hire Me
│       ├── Skills.tsx    # Tech stack grid
│       ├── Projects.tsx  # Featured projects
│       ├── Journey.tsx   # Career timeline + philosophy
│       ├── Certifications.tsx
│       ├── Contact.tsx   # Contact form + info
│       └── Footer.tsx
├── data/
│   └── portfolio.ts      # All content (easy to update)
├── public/
│   └── profile.png       # Your profile photo
└── ...config files
```

---

## ✏️ Customization

All content is centralized in **`data/portfolio.ts`**. Update:

- **`personal`** — Name, email, GitHub, LinkedIn, location
- **`projects`** — Add/modify projects
- **`certifications`** — Add new certifications
- **`skills`** — Add new skills/tools
- **`currentlyLearning`** — Keep this fresh!

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#030712` |
| Primary | `#3B82F6` |
| Secondary | `#60A5FA` |
| Text | `#F9FAFB` |
| Muted | `#9CA3AF` |
| Font | Sora (display) + JetBrains Mono (code) |

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Or connect GitHub → Vercel for automatic deploys.

---

## 📝 Update GitHub URL

In `data/portfolio.ts`, update:
```ts
github: "https://github.com/YOUR_ACTUAL_USERNAME",
```

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Fonts**: Sora + JetBrains Mono (Google Fonts)
- **Icons**: Lucide React
- **Animations**: CSS keyframes + Tailwind animate utilities

---

Built for **Shaik Mohammed Azhar** — Java Full Stack Developer
