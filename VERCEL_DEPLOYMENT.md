# 🚀 Vercel Deployment Guide

Complete guide to deploy your Expense Tracker app on Vercel.

## Prerequisites

- GitHub account (code already pushed)
- Vercel account (free tier works perfectly)
- Your app built and tested locally

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to [vercel.com](https://vercel.com)**
   - Sign in or create a free account
   - Click **"Add New Project"**

2. **Import Your Repository:**
   - Click **"Import Git Repository"**
   - Select your GitHub account
   - Find and select **"Expense-Tracker"** repository
   - Click **"Import"**

3. **Configure Project Settings:**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `frontend` ⚠️ **IMPORTANT!**
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

4. **Environment Variables (if needed later):**
   - Add any environment variables here
   - For now, you can skip this

5. **Click "Deploy"**
   - Vercel will automatically:
     - Install dependencies (`npm install`)
     - Build your app (`npm run build`)
     - Deploy the `dist` folder

6. **Wait for Deployment** (~1-2 minutes)
   - Watch the build logs in real-time
   - Once complete, you'll get a live URL!

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Navigate to frontend folder and deploy:**
   ```bash
   cd frontend
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? → **Yes**
   - Which scope? → Select your account
   - Link to existing project? → **No** (first time)
   - Project name? → `expense-tracker` (or your choice)
   - Directory? → `./` (current directory)
   - Override settings? → **No**

5. **For production deployment:**
   ```bash
   vercel --prod
   ```

## Important Configuration

### Root Directory Setting

⚠️ **CRITICAL:** When deploying from the Vercel dashboard, you MUST set:
- **Root Directory:** `frontend`

This tells Vercel where your project files are located.

### Build Settings (Auto-detected)

Vercel automatically detects Vite projects and sets:
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### SPA Routing

The `vercel.json` file includes rewrite rules for React Router:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures all routes work correctly in your SPA.

## Post-Deployment

### Custom Domain (Optional)

1. Go to **Project Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Vercel provides free SSL certificates

### Environment Variables (If Needed Later)

1. Go to **Project Settings** → **Environment Variables**
2. Add variables:
   - Key: `VITE_API_URL`
   - Value: `https://api.example.com`
3. Redeploy to apply changes

## Continuous Deployment

Once connected to GitHub:
- ✅ **Automatic deploys** on every push to main branch
- ✅ **Preview deploys** for pull requests
- ✅ **Deploy previews** for testing before merging

## Troubleshooting

### Build Fails

1. **Check Root Directory:**
   - Ensure **Root Directory** is set to `frontend`
   - This is the most common issue!

2. **Check Build Logs:**
   - Go to **Deployments** → Click on failed deploy
   - Review error messages
   - Common issues:
     - Missing dependencies
     - Build command errors
     - Node version issues

### Site Shows Blank Page

1. **Check Output Directory:**
   - Should be `dist` (not `build` or `public`)

2. **Check Rewrites:**
   - Ensure `vercel.json` has rewrite rules
   - Should redirect all routes to `index.html`

### Routes Don't Work

- The `vercel.json` rewrite rules handle SPA routing
- If issues persist, verify the rewrite configuration

## Performance Features

Vercel automatically provides:
- ✅ **Edge Network** - Global CDN
- ✅ **HTTPS** - Free SSL certificates
- ✅ **Optimized Assets** - Automatic compression
- ✅ **Caching** - Smart caching strategies
- ✅ **Analytics** - Built-in performance monitoring

## Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Vercel Community:** [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

---

## Quick Checklist

- [ ] Code pushed to GitHub ✅
- [ ] Vercel account created
- [ ] Repository imported
- [ ] Root Directory set to `frontend`
- [ ] Build settings verified
- [ ] Deployed successfully
- [ ] Tested live URL
- [ ] Custom domain added (optional)

---

**Your Expense Tracker is now live on Vercel! 🎉**

Your URL will be: `https://expense-tracker-xxxxx.vercel.app`
