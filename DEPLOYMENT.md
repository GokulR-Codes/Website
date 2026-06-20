# Deployment Guide - Vercel

This guide will walk you through deploying your premium portfolio to Vercel in minutes.

## Prerequisites

- A GitHub account (recommended)
- Vercel account (free at vercel.com)
- Node.js 18+ installed locally (for testing)

## Quick Start (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/premium-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub account
4. Click "New Project"
5. Select your `premium-portfolio` repository
6. Vercel will auto-detect the configuration
7. Click "Deploy"

**That's it!** Your portfolio is now live on a Vercel URL.

### Step 3: Custom Domain (Optional)

1. In Vercel dashboard, go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update your domain's DNS settings (follow Vercel's instructions)
5. Your portfolio is now on your custom domain

## Alternative: Deploy with Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Deploy

```bash
# From project root
vercel
```

### Step 3: Follow Prompts

- Confirm project name
- Select framework (Vite)
- Confirm build settings
- Wait for deployment

Your site will be live at a Vercel URL.

## Alternative: Direct Upload

### Step 1: Build Locally

```bash
pnpm install
pnpm build
```

### Step 2: Upload to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Deploy"
3. Drag and drop the `dist/` folder
4. Wait for deployment

## Environment Variables

If you need environment variables:

1. In Vercel dashboard, go to project settings
2. Click "Environment Variables"
3. Add your variables
4. Redeploy for changes to take effect

Currently, this portfolio doesn't require any environment variables.

## Local Testing Before Deployment

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Troubleshooting

### Build Fails

**Error: "Cannot find module"**
- Solution: Run `pnpm install` again
- Check that all dependencies are listed in `package.json`

**Error: "TypeScript compilation failed"**
- Solution: Check `tsconfig.json` configuration
- Ensure all imports use correct paths

### Site Not Loading

**Blank page**
- Check browser console for errors (F12)
- Ensure build output is in `dist/` folder
- Check that `vercel.json` is correct

**404 errors**
- Ensure routing is configured correctly
- Check that all assets are properly referenced

### Performance Issues

- Optimize images (already done - no images)
- Check that animations aren't too heavy
- Use Vercel Analytics to identify bottlenecks

## Monitoring & Analytics

1. In Vercel dashboard, click "Analytics"
2. Monitor:
   - Page views
   - Response times
   - Error rates
   - Core Web Vitals

## Updating Your Portfolio

### Make Local Changes

```bash
# Make changes to your code
# Test locally with: pnpm dev
```

### Deploy Changes

```bash
# Commit changes
git add .
git commit -m "Update portfolio content"

# Push to GitHub
git push

# Vercel will automatically redeploy!
```

## Custom Domain Setup

### Using Vercel Domains

1. In project settings → Domains
2. Click "Add Domain"
3. Enter your domain
4. Follow DNS setup instructions
5. Wait for DNS propagation (up to 48 hours)

### Using External Domain Registrar

1. Get your Vercel nameservers from project settings
2. Update nameservers at your domain registrar
3. Or add CNAME records pointing to Vercel

## SSL/TLS Certificate

Vercel automatically provides free SSL certificates for all deployments. Your site is secure by default!

## Performance Optimization

Your portfolio is already optimized:
- ✅ Minified CSS and JavaScript
- ✅ Optimized animations (60 FPS)
- ✅ Lazy loading for sections
- ✅ No unnecessary images
- ✅ Fast build times

## Rollback to Previous Version

1. In Vercel dashboard, click "Deployments"
2. Find the deployment you want to rollback to
3. Click the three dots menu
4. Select "Promote to Production"

## Support

- Vercel Docs: https://vercel.com/docs
- GitHub Issues: Create an issue in your repository
- Email: gokulrcys@gmail.com

---

**Your portfolio is now deployment-ready!** 🚀
