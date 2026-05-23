# Prathamesh Thakur — Portfolio Website

A next-gen, immersive portfolio built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, and **Google Gemini AI**.

## 🚀 Features

- **7 Sections**: Hero, About, Skills, Projects, Leadership, AI Chat, Contact
- **Particle Background** with interactive animations
- **Framer Motion** animations throughout
- **AI Chat** powered by Google Gemini (free tier) — visitors can ask anything about Prathamesh
- **Contact Form** → sends directly to Gmail via EmailJS (free, no backend)
- **Dark neon theme** — cyan + purple gradient, glass morphism
- **Fully responsive** — mobile, tablet, desktop
- **Vercel-ready** deployment

## ⚙️ Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

#### Get Gemini API Key (FREE)
1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with Google → Create API Key
3. Copy and paste into `.env.local`

#### Setup EmailJS (FREE — 200 emails/month)
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/) → Create free account
2. **Add Email Service**: Connect your Gmail (prathamesht500@gmail.com)
3. **Create Email Template** with these variables:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email
   - `{{subject}}` — subject
   - `{{message}}` — message body
4. Copy **Service ID**, **Template ID**, and **Public Key** into `.env.local`

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 4. Deploy to Vercel
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add environment variables in Vercel dashboard
4. Deploy!

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + custom CSS animations
- **Animations**: Framer Motion
- **Particles**: tsParticles
- **AI**: Google Gemini 1.5 Flash (free tier)
- **Email**: EmailJS (free tier)
- **Icons**: React Icons
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/
│   ├── api/chat/route.ts    # Gemini AI API endpoint
│   ├── globals.css          # Global styles + animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── sections/
│   │   ├── Hero.tsx         # Landing section
│   │   ├── About.tsx        # About me
│   │   ├── Skills.tsx       # Tech stack + skills
│   │   ├── Projects.tsx     # Featured projects
│   │   ├── Leadership.tsx   # Leadership + education
│   │   ├── AIChat.tsx       # Ask AI about me
│   │   └── Contact.tsx      # Contact form
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ParticlesBackground.tsx
│   └── ClientParticles.tsx
└── .env.local               # Your API keys (not committed)
```
