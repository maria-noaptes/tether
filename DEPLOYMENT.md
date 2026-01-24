# Tether - Vercel Deployment Guide

## Prerequisites

- Git repository (✅ already initialized)
- GitHub/GitLab/Bitbucket account
- Vercel account (free at [vercel.com](https://vercel.com))

## Option 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push to GitHub

```bash
# Add all changes
git add .

# Commit your changes
git commit -m "Prepare for Vercel deployment"

# Create a new repository on GitHub, then push
git remote add origin https://github.com/YOUR_USERNAME/tether.git
git push -u origin master
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **"Add New Project"**
3. **Import** your GitHub repository
4. Vercel will auto-detect Next.js settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
5. Click **"Deploy"**

✅ Your site will be live in ~2 minutes at `https://your-project.vercel.app`

---

## Option 2: Deploy via Vercel CLI (Faster)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login and Deploy

```bash
# Login to Vercel
vercel login

# Deploy (will prompt for configuration)
vercel

# For production deployment
vercel --prod
```

The CLI will ask you a few questions:

- Set up and deploy? **Yes**
- Which scope? **Select your account**
- Link to existing project? **No** (first time)
- What's your project's name? **tether** (or your preference)
- In which directory is your code located? **./** (default)

✅ Done! Your site is deployed.

---

## Post-Deployment

### Automatic Deployments

Once connected to Git:

- **Every push to main/master** = Production deployment
- **Pull requests** = Preview deployments (with unique URL)

### Environment Variables (if needed)

Add them in Vercel Dashboard:

1. Go to your project
2. Settings → Environment Variables
3. Add variables like `DATABASE_URL`, `API_KEY`, etc.

### Custom Domain (Optional)

1. Go to your project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

---

## Build Configuration

Your project is already configured correctly:

**package.json** scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

No additional configuration needed! 🎉

---

## Troubleshooting

### Build Fails

- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Test locally: `npm run build`

### Styles Not Loading

- Already fixed! Your `globals.css` uses Tailwind CSS v4 syntax

### Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)

---

## Quick Commands Reference

```bash
# First-time deployment
vercel

# Production deployment
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# Remove deployment
vercel rm [deployment-url]
```

---

**Ready to deploy!** Follow Option 1 or Option 2 above. ✨
