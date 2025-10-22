# MyInmo Blog - Deployment Guide

Complete guide to deploy your blog to production.

## Prerequisites

- GitHub account
- Vercel account (sign up at vercel.com with your GitHub account)
- Cloudflare account (already set up with myinmo.co)

## Step 1: Push to GitHub

Since git command line tools need reinstallation, you have two options:

### Option A: Install Xcode Command Line Tools (Recommended)

1. Open Terminal
2. Run: `xcode-select --install`
3. Follow the prompts to install
4. Once installed, initialize git in your blog project:

```bash
cd /Users/cairochong/Documents/inmo_blogs
git init
git add .
git commit -m "Initial commit: MyInmo Blog with Next.js and MDX"
```

5. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Repository name: `inmo_blogs`
   - Make it **Public** or **Private** (your choice)
   - DO NOT initialize with README (we already have one)
   - Click "Create repository"

6. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/inmo_blogs.git
git branch -M main
git push -u origin main
```

### Option B: Use GitHub Desktop (Alternative)

1. Download GitHub Desktop from https://desktop.github.com
2. Open GitHub Desktop
3. File → Add Local Repository
4. Choose `/Users/cairochong/Documents/inmo_blogs`
5. Click "Publish repository"
6. Set name to "inmo_blogs"
7. Click "Publish Repository"

## Step 2: Deploy to Vercel

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click "Add New..." → "Project"

2. **Import Git Repository**
   - Click "Import Git Repository"
   - Select your GitHub account
   - Find `inmo_blogs` in the list
   - Click "Import"

3. **Configure Project**

   Vercel should auto-detect Next.js settings, but verify:

   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Environment Variables**

   You don't need any environment variables for now. Click "Deploy"

5. **Wait for Deployment**

   The deployment takes about 1-2 minutes. You'll see:
   - Building
   - Deploying
   - ✓ Ready

6. **Get Your Deployment URL**

   Once deployed, you'll get a URL like:
   ```
   https://inmo-blogs-XXXXX.vercel.app
   ```

   Copy this URL - you'll need it for Cloudflare DNS setup.

## Step 3: Add Custom Domain (blog.myinmo.co)

### In Vercel:

1. Go to your project settings
2. Click "Domains" tab
3. Add domain: `blog.myinmo.co`
4. Vercel will show you DNS records to add

### In Cloudflare:

1. Go to your Cloudflare dashboard
2. Select `myinmo.co` domain
3. Go to DNS → Records
4. Add a **CNAME record**:
   - **Type**: CNAME
   - **Name**: blog
   - **Target**: cname.vercel-dns.com
   - **Proxy status**: Proxied (orange cloud)
   - **TTL**: Auto

5. Click "Save"

### Verify in Vercel:

1. Go back to Vercel → Domains
2. Wait 1-2 minutes for DNS propagation
3. You should see "Valid Configuration" with a checkmark
4. Your blog is now live at: **https://blog.myinmo.co**

## Step 4: Enable Automatic Deployments

Automatic deployments are already enabled! Every time you push to the `main` branch:

1. Vercel automatically detects the change
2. Builds your site
3. Deploys the new version
4. No manual intervention needed

## Adding New Blog Posts (After Deployment)

1. Create new `.mdx` file in `content/posts/`
2. Add frontmatter and content
3. Commit and push:

```bash
git add content/posts/your-new-post.mdx
git commit -m "Add new blog post: Your Post Title"
git push
```

4. Vercel automatically rebuilds and deploys (takes ~2 minutes)
5. Your new post appears at blog.myinmo.co

## Monitoring & Analytics

### Vercel Analytics (Free)

1. In Vercel project settings → Analytics
2. Enable Web Analytics
3. View real-time traffic, page views, and performance metrics

### Google Analytics (Optional)

To add Google Analytics:

1. Get your GA4 Measurement ID
2. Add to `app/layout.tsx`:

```tsx
// In the <head> section
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'YOUR-GA-ID');
  `}
</Script>
```

## Troubleshooting

### DNS Not Propagating

- Wait 5-10 minutes (Cloudflare is usually fast)
- Check DNS with: https://dnschecker.org
- Make sure CNAME points to `cname.vercel-dns.com`
- Make sure Proxy is enabled (orange cloud)

### Build Failing

- Check Vercel deployment logs
- Most common issue: Missing dependencies
- Solution: Make sure package.json is pushed to GitHub

### Blog Posts Not Showing

- Make sure .mdx files are in `content/posts/`
- Check frontmatter format (all required fields present)
- Verify build succeeded in Vercel
- Clear browser cache and hard refresh

## Performance Optimization

Your blog is already optimized with:

- ✓ Static Site Generation (SSG)
- ✓ Cloudflare CDN
- ✓ Automatic image optimization (Next.js)
- ✓ Code splitting
- ✓ Prefetching

Expected performance:
- **Lighthouse Score**: 95-100
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Global CDN**: Content served from 200+ locations

## Future Enhancements

When you're ready to scale (50+ posts/month):

1. **Migrate to Headless CMS**
   - Sanity.io or Contentful
   - Visual editor for non-technical team members
   - Media management
   - Version control for content

2. **Add Search Functionality**
   - Algolia for instant search
   - Full-text search across all posts
   - Filtering by category/author

3. **Newsletter Integration**
   - ConvertKit or Mailchimp
   - Automated email campaigns
   - Subscriber management

4. **Comments System**
   - Disqus or Giscus
   - Community engagement
   - Moderation tools

## Summary

Your blog setup:

- **Local**: `/Users/cairochong/Documents/inmo_blogs`
- **GitHub**: `https://github.com/YOUR_USERNAME/inmo_blogs`
- **Vercel**: `https://inmo-blogs-XXXXX.vercel.app`
- **Production**: `https://blog.myinmo.co`

**Content workflow**:
1. Create MDX file locally
2. Commit and push to GitHub
3. Vercel automatically deploys
4. Live in 2 minutes

**Posting frequency**: Can easily handle 30-40 posts/month with this setup.

---

Need help? Check the README.md for more details or open an issue on GitHub.
