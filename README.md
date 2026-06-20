# Gokul R - Premium Data Analyst Portfolio

A modern, interactive portfolio website showcasing data analytics expertise, AI/ML projects, and professional achievements. Built with React 19, Framer Motion, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Premium dark theme with gradient accents and smooth animations
- **Interactive Components**: Hover effects, animated counters, and smooth transitions
- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Performance Optimized**: Fast load times, optimized animations
- **Professional Layout**: Clean, minimal aesthetic with focus on content
- **SEO Ready**: Proper meta tags and semantic HTML

## 📋 Sections

- **Hero Section**: Eye-catching introduction with animated gradients
- **Metrics Dashboard**: Animated counters showing impact metrics
- **Featured Projects**: 4 production-ready projects with detailed information
- **Technical Skills**: Organized by category (Programming, Data Tools, Databases, ML, Technologies)
- **Recognition & Awards**: Timeline of achievements and milestones
- **Professional Certifications**: Industry-recognized credentials
- **Contact Section**: Easy ways to connect

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom theme
- **Animations**: Framer Motion
- **Routing**: Wouter
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📦 Project Structure

```
premium-portfolio/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── premium/          # Custom premium components
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── HeroSection.tsx
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   ├── SkillChip.tsx
│   │   │   │   ├── AchievementTimeline.tsx
│   │   │   │   ├── MetricCounter.tsx
│   │   │   │   └── Footer.tsx
│   │   │   └── ui/               # shadcn/ui components
│   │   ├── pages/
│   │   │   ├── Home.tsx          # Main portfolio page
│   │   │   └── NotFound.tsx      # 404 page
│   │   ├── contexts/             # React contexts
│   │   ├── hooks/                # Custom hooks
│   │   ├── lib/                  # Utility functions
│   │   ├── App.tsx               # Root component
│   │   ├── main.tsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── index.html
│   └── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── vercel.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. **Clone or extract the project**
```bash
cd premium-portfolio
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Start development server**
```bash
pnpm dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
pnpm build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
pnpm preview
```

## 🌐 Deployment on Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow the prompts** to connect your GitHub/GitLab account and deploy

### Option 2: GitHub Integration (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/premium-portfolio.git
git push -u origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the configuration
   - Click "Deploy"

### Option 3: Manual Upload

1. **Build the project**
```bash
pnpm build
```

2. **Upload `dist/` folder to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Drag and drop the `dist/` folder
   - Your site will be live instantly

## 🎨 Customization

### Update Your Information

Edit `client/src/pages/Home.tsx` to update:
- Your name and title
- Project descriptions and links
- Skills and technologies
- Achievements and awards
- Contact information
- Certifications

### Modify Colors

Edit `client/src/index.css` to customize:
- Primary color (blue)
- Accent color (cyan)
- Background colors
- Text colors
- Gradients

### Add New Projects

In `Home.tsx`, add to the `projects` array:

```typescript
{
  title: "Your Project Title",
  description: "Project description",
  tags: ["Tech1", "Tech2"],
  metrics: [
    { label: "Metric", value: "Value" },
  ],
  links: {
    github: "https://github.com/...",
  },
  status: "Status",
  statusColor: "from-color-500 to-color-500",
}
```

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Mobile phones (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)
- Large screens (1280px and up)

## ⚡ Performance

- Optimized animations (60 FPS)
- Lazy loading for sections
- Minimal JavaScript bundle
- CSS-in-JS with Tailwind
- Fast page transitions

## 🔍 SEO

- Semantic HTML structure
- Meta tags for social sharing
- Open Graph support
- Structured data ready
- Mobile-friendly design

## 🎯 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions:
- Email: gokulrcys@gmail.com
- LinkedIn: [Gokul R](https://www.linkedin.com/in/gokul-r-codes/)
- GitHub: [GokulR-Codes](https://github.com/GokulR-Codes)

---

**Built with ❤️ by Gokul R**
