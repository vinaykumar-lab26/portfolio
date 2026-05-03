# Vinay Kumar Thoutam — Portfolio

A personal portfolio site built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed in a refined, editorial dark aesthetic.

---

## 🚀 Quick deploy to Vercel (recommended)

The fastest path — your site will be live in about 2 minutes.

### Option 1: Push to GitHub, then import to Vercel

1. **Create a new GitHub repo** (e.g. `vinay-portfolio`).
2. **Push this folder** to the repo:

   ```bash
   cd vinay-portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vinay-portfolio.git
   git push -u origin main
   ```

3. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub, and click **Import** on this repo.
4. Leave all defaults (Vercel auto-detects Next.js). Click **Deploy**.
5. You'll get a URL like `https://vinay-portfolio.vercel.app`. Add it to your resume.

### Option 2: Vercel CLI

```bash
npm install -g vercel
cd vinay-portfolio
vercel
```

Follow the prompts. Done.

---

## 🛠 Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Structure

```
app/
├── components/
│   ├── Navbar.tsx        # Sticky nav with smooth-scroll
│   ├── Hero.tsx          # Name, intro, stats
│   ├── About.tsx         # Bio + side panel
│   ├── Experience.tsx    # Splan + Macroserv timeline
│   ├── Projects.tsx      # PIAM, Visitor, Hotel, AI workflow
│   ├── Skills.tsx        # Categorized stack + marquee
│   ├── Contact.tsx       # Email, phone, LinkedIn
│   └── Footer.tsx
├── globals.css           # Theme + grain texture + animations
├── layout.tsx            # Fonts + metadata
└── page.tsx              # Composes all sections
```

---

## ✏️ Customizing

| What                                  | Where                                          |
| ------------------------------------- | ---------------------------------------------- |
| Headline / intro text                 | `app/components/Hero.tsx`                      |
| Bio paragraphs                        | `app/components/About.tsx`                     |
| Job descriptions                      | `app/components/Experience.tsx` (`jobs` array) |
| Project cards                         | `app/components/Projects.tsx` (`projects`)     |
| Skill groups                          | `app/components/Skills.tsx` (`skillGroups`)    |
| Email / phone / LinkedIn              | `app/components/Contact.tsx` (`channels`)      |
| Colors (accent, bg, text)             | `tailwind.config.ts`                           |
| SEO title / description               | `app/layout.tsx` (`metadata`)                  |

### Tip — add a profile photo

Drop a square image at `public/avatar.jpg` and add it to the Hero or About section with:

```tsx
<img src="/avatar.jpg" alt="Vinay" className="w-32 h-32 rounded-full" />
```

### Tip — add a resume PDF

Put your resume at `public/resume.pdf` and link to it from the Hero:

```tsx
<a href="/resume.pdf" download>Download resume</a>
```

---

## 🎨 Design notes

- **Fonts**: Instrument Serif (display) + DM Sans (body) + JetBrains Mono (eyebrows)
- **Palette**: Charcoal base `#0a0a0a` with warm cream text and a muted gold accent `#d4a574`
- **Texture**: Subtle SVG grain overlay for depth
- **Motion**: Framer Motion entrance animations, CSS marquee on skills

---

## 📦 Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** (icons)

---

Built for Vinay Kumar Thoutam · Hyderabad, India
