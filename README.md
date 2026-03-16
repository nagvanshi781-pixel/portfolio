# 🚀 Prince Soni — Portfolio Website

Futuristic, responsive portfolio built with **Next.js 14 (App Router) + TypeScript + TailwindCSS + Framer Motion**.

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          ← Backend: Nodemailer email API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  ← Main page (assembles all sections)
├── components/
│   ├── AnimatedBackground.tsx    ← Canvas particle background
│   ├── Splash.tsx                ← Intro screen (1.4s)
│   ├── Navbar.tsx                ← Sticky nav + mobile menu
│   ├── ScrollUtils.tsx           ← ScrollProgress, SectionDots, RevealOnScroll
│   ├── Hero.tsx                  ← Hero section with counters
│   ├── Skills.tsx                ← Skill cards grid
│   ├── Experience.tsx            ← Timeline accordion
│   ├── Projects.tsx              ← Project cards (3D hover)
│   ├── Achievements.tsx          ← Animated counter achievement cards
│   ├── Education.tsx             ← Education + certifications
│   └── Contact.tsx               ← Email form + social links + resume download
├── lib/
│   ├── resumeData.ts             ← All resume data as typed JSON
│   └── utils.ts                  ← cn() utility
├── public/
│   └── resume.pdf                ← ⚠️ ADD YOUR RESUME PDF HERE
├── .env.local                    ← ⚠️ Add your SMTP credentials here
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Edit `.env.local`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=soniprince1408@gmail.com
SMTP_PASS=your_gmail_app_password   ← Generate at myaccount.google.com/apppasswords
CONTACT_TO=soniprince1408@gmail.com
```

> **Gmail App Password Setup:**
> 1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
> 2. Select "Mail" + "Other device" → name it "Portfolio"
> 3. Copy the 16-char password → paste as `SMTP_PASS`

### 3. Add your resume PDF
Place your resume as `public/resume.pdf` — this enables the "Download Resume" button.

### 4. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Build for production
```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel (Recommended — Free)

```bash
npm install -g vercel
vercel
```

Then add environment variables in the Vercel dashboard under **Settings → Environment Variables**.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Splash Screen** | Animated PS monogram + loading bar (1.4s) |
| **Animated Background** | Canvas particles + gradient mesh + connecting lines |
| **Scroll Progress** | Thin gradient bar at top |
| **Section Spy Dots** | Right-side sticky nav dots |
| **Dark/Light Toggle** | Full CSS variable theme switch |
| **Hero Counters** | Animated number counters from resume data |
| **Experience Accordion** | Expand/collapse with Framer Motion |
| **3D Project Cards** | Perspective tilt on hover |
| **Achievement Counters** | Auto-animate when scrolled into view |
| **Contact Form** | Sends email via Nodemailer + auto-reply |
| **GitHub Link** | Links to github.com/princesoni781 |
| **Resume Download** | Direct PDF download |
| **Responsive** | Mobile (360px) → Tablet → Desktop (1280px+) |
| **Reduced Motion** | Respects `prefers-reduced-motion` |

---

## 📧 Email Setup Notes

The contact form uses **Nodemailer** (server-side, no third-party service needed).

- Sender gets an **auto-reply** confirming receipt
- You receive a **formatted email** with all form details
- Works with Gmail, Outlook, or any SMTP provider

---

## 🎨 Design System

- **Display Font:** Bebas Neue (section titles, hero, logo)
- **Body Font:** Outfit (readable, modern)
- **Mono Font:** JetBrains Mono (labels, tags, code)
- **Accent:** `#00d2ff` (cyan) — primary brand color
- **Secondary:** `#00ff9d` (green) — bullets, success states
- **Tertiary:** `#f0c040` (gold) — achievements, stack tags
- **Background:** `#050810` (near-black deep space)

---

Built with ❤️ for Prince Soni's Data Analyst Portfolio · March 2026
