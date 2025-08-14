# 🚀 Portfolio Website Deployment Guide

## Prerequisites
- [ ] GitHub repository pushed and ready
- [ ] PostgreSQL database (Neon recommended)
- [ ] Environment variables configured

## Environment Variables Required
```bash
NODE_ENV=production
PORT=10000
HOST=0.0.0.0
DATABASE_URL=postgresql://username:password@host:port/database
```

## Option 1: Render (Recommended - Free)

### Step 1: Sign Up
1. Go to [render.com](https://render.com)
2. Sign up with GitHub account
3. Connect your repository

### Step 2: Create Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repo
3. Configure:
   - **Name**: `portfolio-website`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`

### Step 3: Set Environment Variables
1. Go to Environment tab
2. Add:
   - `NODE_ENV`: `production`
   - `PORT`: `10000`
   - `HOST`: `0.0.0.0`
   - `DATABASE_URL`: Your Neon PostgreSQL URL

### Step 4: Deploy
1. Click "Create Web Service"
2. Wait for build to complete
3. Your site will be available at: `https://your-app-name.onrender.com`

## Option 2: Railway (Alternative)

### Step 1: Sign Up
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project

### Step 2: Deploy
1. Add GitHub repository
2. Railway will auto-detect Node.js
3. Set environment variables
4. Deploy automatically

## Database Setup (Neon)

### Step 1: Create Database
1. Go to [neon.tech](https://neon.tech)
2. Sign up and create project
3. Get connection string

### Step 2: Configure
1. Copy connection string
2. Set as `DATABASE_URL` in hosting platform
3. Run migrations: `npm run db:push`

## Post-Deployment

### Check List
- [ ] Website loads correctly
- [ ] Database connection works
- [ ] All routes function properly
- [ ] Images and assets load
- [ ] Contact form works
- [ ] Performance is good

### Custom Domain (Optional)
1. Buy domain from provider
2. Add DNS records pointing to hosting platform
3. Configure in hosting platform dashboard

## Troubleshooting

### Common Issues
- **Build fails**: Check Node.js version compatibility
- **Database connection**: Verify DATABASE_URL format
- **Port issues**: Ensure PORT is set correctly
- **Static files**: Check build output directory

### Support
- Render: [docs.render.com](https://docs.render.com)
- Railway: [docs.railway.app](https://docs.railway.app)
- Neon: [docs.neon.tech](https://docs.neon.tech)

## Cost Estimation
- **Render**: Free tier available
- **Railway**: $5/month after free tier
- **Neon**: Free tier available
- **Total**: $0-5/month for full deployment


