# Deploy React Ecommerce to Vercel

This guide will help you deploy your React ecommerce project to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Account**: Required for importing your project
3. **Project Ready**: Your project should be committed to Git

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Vercel will automatically detect it as a Vite + React project
5. Click **"Deploy"**

### Step 3: Configuration
Vercel will automatically use the `vercel.json` file I created with these settings:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy from Project Directory
```bash
cd /path/to/your/react-ecommerce
vercel
```

Follow the prompts:
- Link to existing Vercel project or create new
- Confirm settings (build command, output directory)
- Deploy

## Method 3: Deploy with GitHub Integration

### Step 1: Connect GitHub to Vercel
1. In Vercel dashboard, go to **Settings** → **GitHub**
2. Install Vercel GitHub App
3. Grant access to your repository

### Step 2: Automatic Deployment
- Every push to `main` branch will automatically deploy
- Preview deployments for every pull request
- Custom domains can be configured in project settings

## Environment Variables (If Needed)

If you need environment variables (API keys, etc.):

### In Vercel Dashboard:
1. Go to your project → **Settings** → **Environment Variables**
2. Add your variables
3. Redeploy for changes to take effect

### Via CLI:
```bash
vercel env add VARIABLE_NAME
```

## Custom Domain Setup

### In Vercel Dashboard:
1. Go to project → **Settings** → **Domains**
2. Add your custom domain
3. Update DNS records as instructed by Vercel

## Troubleshooting

### Common Issues:

1. **Build Failures**:
   - Check `package.json` has correct build script
   - Ensure all dependencies are in `package.json`
   - Check `vite.config.js` configuration

2. **404 Errors on Refresh**:
   - The `vercel.json` file handles this with rewrites
   - Ensure SPA routing is properly configured

3. **Environment Variables**:
   - Make sure variables are added in Vercel dashboard
   - Use `process.env.VARIABLE_NAME` in your code

4. **Images Not Loading**:
   - Ensure image URLs are absolute or properly imported
   - Check CORS settings if using external images

## Deployment Checklist

Before deploying, ensure:

- [ ] Project is committed to Git
- [ ] `vercel.json` file is present
- [ ] `package.json` has correct scripts
- [ ] All dependencies are listed
- [ ] No console errors in development
- [ ] Build runs locally: `npm run build`
- [ ] Preview works locally: `npm run preview`

## Post-Deployment

1. **Test Your App**: Visit the deployed URL and test all features
2. **Check Console**: Open browser dev tools to check for errors
3. **Monitor Performance**: Use Vercel Analytics to monitor performance
4. **Set Up Alerts**: Configure alerts for errors or downtime

## Vercel Features Available

- **Automatic HTTPS**: SSL certificates are automatically provided
- **Global CDN**: Your app is served from edge locations worldwide
- **Instant Rollbacks**: Quickly rollback to previous deployments
- **Analytics**: Monitor performance and user behavior
- **Preview Deployments**: Test changes before production

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Community**: [vercel.com/community](https://vercel.com/community)
- **Support**: Support available through Vercel dashboard

Your React ecommerce app is now ready for deployment! 🚀
