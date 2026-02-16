# 🚀 Netlify Deployment Guide

Complete guide to deploy your Expense Tracker app on Netlify.

## Prerequisites

- GitHub account (for Option 1)
- Netlify account (free tier works perfectly)
- Your app built and tested locally

## Option 1: Deploy via Netlify Dashboard (Easiest)

### Step 1: Prepare Your Code

1. Make sure your code is pushed to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Expense Tracker app"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

### Step 2: Deploy on Netlify

1. **Go to [netlify.com](https://netlify.com)**
   - Sign in or create a free account
   - Click **"Add new site"** → **"Import an existing project"**

2. **Connect to GitHub:**
   - Click **"GitHub"** button
   - Authorize Netlify to access your repositories
   - Select your repository

3. **Configure Build Settings:**
   - **Base directory:** `frontend` (if your repo root contains frontend folder)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** Leave default (or set to 18+)

4. **Click "Deploy site"**
   - Netlify will automatically:
     - Install dependencies (`npm install`)
     - Build your app (`npm run build`)
     - Deploy the `dist` folder

5. **Wait for deployment** (~1-2 minutes)
   - You'll see build logs in real-time
   - Once complete, you'll get a live URL!

### Step 3: Customize Your Site

1. **Change Site Name:**
   - Go to **Site settings** → **Change site name**
   - Choose a custom name (e.g., `my-expense-tracker`)
   - Your URL will be: `https://your-site-name.netlify.app`

2. **Add Custom Domain (Optional):**
   - Go to **Domain settings**
   - Add your custom domain
   - Follow DNS configuration instructions

## Option 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Step 2: Login

```bash
netlify login
```

This will open your browser to authenticate.

### Step 3: Deploy

```bash
cd frontend
netlify deploy --prod
```

Follow the prompts:
- **Create & configure a new site?** → Yes
- **Team:** Select your team
- **Site name:** Enter a name (or leave blank for random)
- **Publish directory:** `dist`

Your site will be live at `https://your-site-name.netlify.app`

## Option 3: Drag & Drop Deployment (Quickest)

### Step 1: Build Your App

```bash
cd frontend
npm install
npm run build
```

### Step 2: Deploy

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `dist` folder from your frontend directory
3. Wait for upload and deployment (~30 seconds)
4. Copy your live URL!

**Note:** This method requires manual redeployment for updates.

## Configuration Files

The project includes:

- **`netlify.toml`** - Netlify configuration
  - Build command: `npm run build`
  - Publish directory: `dist`
  - SPA redirect rules

- **`public/_redirects`** - SPA routing support
  - Ensures React Router works correctly
  - Redirects all routes to `index.html`

## Troubleshooting

### Build Fails

1. **Check Node version:**
   - Netlify uses Node 18 by default
   - If issues, specify in `netlify.toml`:
     ```toml
     [build.environment]
       NODE_VERSION = "18"
     ```

2. **Check build logs:**
   - Go to **Deploys** → Click on failed deploy
   - Review error messages

### Site Shows Blank Page

1. **Check publish directory:**
   - Should be `dist` (not `build` or `public`)

2. **Check redirects:**
   - Ensure `_redirects` file exists in `public` folder
   - Should contain: `/*    /index.html   200`

### Routes Don't Work

- The `_redirects` file handles SPA routing
- If issues persist, check `netlify.toml` redirect rules

## Continuous Deployment

Once connected to GitHub:
- **Automatic deploys** on every push to main branch
- **Preview deploys** for pull requests
- **Deploy previews** for testing before merging

## Environment Variables (If Needed)

If you add environment variables later:

1. Go to **Site settings** → **Environment variables**
2. Add variables:
   - Key: `VITE_API_URL`
   - Value: `https://api.example.com`
3. Redeploy to apply changes

## Performance Tips

- Netlify automatically:
  - Optimizes assets
  - Enables CDN
  - Provides HTTPS
  - Handles caching

## Support

- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com)
- **Netlify Community:** [community.netlify.com](https://community.netlify.com)

---

**Your Expense Tracker is now live! 🎉**

Share your URL: `https://your-site-name.netlify.app`
