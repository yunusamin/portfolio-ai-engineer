# Yunus Amin — Personal Portfolio Website (React + JavaScript)

> Modern, professional, and visually impressive personal portfolio website for **Yunus Amin**, Computer Science student and aspiring AI Engineer specializing in **Agentic AI**, **Multi-Agent Systems**, and **AI Workflow Automation**.

---

## ⚡ Tech Stack & Architecture

- **Core Framework:** [React 18](https://react.dev/) + **JavaScript (JSX)**
- **Build Tooling:** [Vite 5](https://vitejs.dev/) (Sub-second hot-module replacement and optimized production bundling)
- **Icons:** [Lucide React](https://lucide.dev/) (Crisp, modern developer icons)
- **Styling:** Custom Modern CSS Design System with dark glassmorphism, glowing teal accents (`#2dd4bf`), responsive layout grids, and KaTeX-compatible typography
- **Interactive AI Graphics:** Autonomous HTML5 Canvas Multi-Agent Mesh with dynamic data packet routing

---

## 📁 Project Structure

```text
portfolio-ai-engineer/
├── index.html                     # Vite root HTML template
├── package.json                   # Dependencies & project scripts
├── vite.config.js                 # Vite bundler configuration
├── public/
│   └── favicon.svg                # Modern "YA" monogram SVG favicon
├── src/
│   ├── main.jsx                   # React entry point
│   ├── App.jsx                    # Root application component
│   ├── index.css                  # Global design system & theme variables
│   ├── data/
│   │   └── portfolioData.js       # Centralized, verified portfolio information
│   └── components/
│       ├── Navbar.jsx             # Sticky glassmorphic navbar with active scroll tracking
│       ├── Hero.jsx               # Hero banner with prominent title, badges & dual CTAs
│       ├── AgentCanvas.jsx        # Interactive multi-agent neural mesh canvas
│       ├── About.jsx              # About me, engineering philosophy & focus pillars
│       ├── Education.jsx          # Education timeline (GDC Hayatabad & SMIT Peshawar)
│       ├── Skills.jsx             # Categorized technical skills (Python, C++, Agentic AI, etc.)
│       ├── Projects.jsx           # Featured project card: n8n Receipt Processing pipeline
│       ├── WorkflowDiagram.jsx    # Interactive 5-stage architecture pipeline inspector
│       ├── Testimonials.jsx       # Client testimonial from Sarah Jenkins (Apex Tech)
│       ├── Contact.jsx            # Interactive contact form, clipboard copy & social links
│       └── Footer.jsx             # Clean footer with back-to-top & copyright
└── README.md                      # Documentation & deployment guide
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or newer) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the URL displayed in your terminal).

### 3. Build for Production
```bash
npm run build
```
This generates an optimized, minified production build inside the `dist/` folder.

### 4. Preview Production Build Locally
```bash
npm run preview
```

---

## 🎯 Sections & Verified Profile Details

1. **Hero Section:**
   - Name: **Yunus Amin**
   - Title: **CS Student & Aspiring AI Engineer**
   - Dual CTAs: *"Explore My Work"* and *"Contact Me"*
   - AI Design Element: Interactive canvas visualizing a live multi-agent swarm architecture.

2. **About Me:**
   - Background as a passionate CS student designing intelligent multi-agent workflows.
   - Core specialization: *Developing clean, scalable, and efficient AI-powered solutions that solve real-world automation challenges.*

3. **Education & Training:**
   - **BS Computer Science (BSCS):** Government Degree College (GDC), Hayatabad, Peshawar (3rd Semester, 2025–2029)
   - **Agentic AI Certification Course:** Saylani Mass IT Training (SMIT), Peshawar (Currently Enrolled)

4. **Technical Skills:**
   - **Programming Languages:** Python, C++
   - **AI & Automation:** Agentic AI, Multi-Agent Systems, n8n Workflow Automation

5. **Featured Project:**
   - **Automated Receipt Processing & Budget Alert Workflow (n8n)**
   - Features: Image ingestion, OCR expense extraction, automatic financial spreadsheet sync, budget threshold monitoring, and automated email alerts.
   - Includes an **interactive 5-step workflow diagram** where visitors can click each step to inspect the operations and data outputs.

6. **Client Testimonial:**
   - **Sarah Jenkins** (Operations Lead at Apex Tech):
     > *"Yunus built an incredible receipt processing workflow using N8N for our financial operations. The automated budget alert feature saved us dozens of hours in manual tracking."*

7. **Contact Information:**
   - **Email:** [yunuskhan11011@gmail.com](mailto:yunuskhan11011@gmail.com) (with 1-click clipboard copy button)
   - **LinkedIn:** [linkedin.com/in/yunus-amin](https://linkedin.com/in/yunus-amin)
   - **Twitter / X:** [x.com/yunus_amin](https://x.com/yunus_amin)
   - Interactive contact form with input validation and dispatch states.

---

## 🌐 Free One-Click Deployment

### Option 1: Vercel (Recommended for React & Vite)
1. Push this repository to your GitHub account:
   ```bash
   git add .
   git commit -m "feat: complete React portfolio for Yunus Amin"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and log in with GitHub.
3. Click **"New Project"**, select `portfolio-ai-engineer`.
4. Vercel automatically detects **Vite**; leave default settings and click **Deploy**.
5. Your site is live in ~30 seconds with automated CI/CD and free HTTPS.

### Option 2: Netlify
1. Log in to [netlify.com](https://netlify.com).
2. Click **"Add new site" > "Import an existing project"**.
3. Connect your repository.
4. Set Build command: `npm run build` and Publish directory: `dist`.
5. Click **Deploy**.

### Option 3: GitHub Pages
1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```
2. In `vite.config.js`, set `base: '/portfolio-ai-engineer/'`.
3. In `package.json`, add `"deploy": "gh-pages -d dist"`.
4. Run `npm run build && npm run deploy`.

---

## 🎨 Easy Theme Customization
To adjust colors or typography, simply modify the CSS variables in [`src/index.css`](src/index.css):
```css
:root {
  --bg-base: #0b0f12;           /* Deep dark charcoal background */
  --bg-card: rgba(18, 24, 30, 0.75); /* Glassmorphic card surfaces */
  --accent-teal: #2dd4bf;       /* Primary futuristic accent */
  --accent-cyan: #38bdf8;       /* Secondary accent */
  --text-primary: #f8fafc;      /* Soft off-white headings */
  --text-secondary: #94a3b8;    /* Muted descriptive body */
}
```

---

## 📄 License & Attribution
Designed & developed for **Yunus Amin**. Feel free to update content in [`src/data/portfolioData.js`](src/data/portfolioData.js) as your studies and automation projects expand!

