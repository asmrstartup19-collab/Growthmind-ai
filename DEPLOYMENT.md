# Deployment Guide

This guide will help you deploy the GrowthMind AI application to production.

## Prerequisites

- GitHub account (for code hosting)
- Vercel account (free tier available)
- PostgreSQL database (Supabase, Neon, or Vercel Postgres - all have free tiers)

## Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest and most reliable platform for Next.js applications.

### Step 1: Prepare Your Code

1. **Build the project locally to check for errors:**
   ```bash
   npm run build
   ```

2. **Commit and push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

### Step 2: Set Up Database

Choose one of these free PostgreSQL options:

#### Option A: Supabase (Recommended)
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for free
3. Create a new project
4. Go to **Settings** → **Database**
5. Copy the **Connection string** (URI format)
   - Example: `postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres`

#### Option B: Neon
1. Go to [https://neon.tech](https://neon.tech)
2. Sign up for free
3. Create a new project
4. Copy the connection string from the dashboard

#### Option C: Vercel Postgres
1. After connecting your repo on Vercel
2. Go to **Storage** → **Postgres**
3. Create a new database
4. Copy the connection string

### Step 3: Deploy to Vercel

1. **Go to [https://vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "Add New Project"**
4. **Import your GitHub repository**
5. **Configure the project:**
   - Framework Preset: **Next.js**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

6. **Add Environment Variables:**
   Click **Environment Variables** and add:
   ```
   DATABASE_URL=your-postgres-connection-string
   NEXTAUTH_SECRET=generate-a-random-string-here
   NEXTAUTH_URL=https://your-project.vercel.app
   ```
   
   **To generate NEXTAUTH_SECRET:**
   ```bash
   openssl rand -base64 32
   ```
   Or use an online generator: https://generate-secret.vercel.app/32

7. **Deploy!**
   Click **Deploy** and wait for the build to complete.

### Step 4: Run Database Migrations

After deployment, you need to run migrations:

**Option A: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Link your project
vercel link

# Run migrations
vercel env pull .env.local
npx prisma migrate deploy
```

**Option B: Using Vercel Dashboard**
1. Go to your project on Vercel
2. Go to **Settings** → **Functions**
3. Add a new serverless function to run migrations (advanced)

**Option C: Direct Database Access**
If your database provider has a SQL editor:
1. Open your database SQL editor
2. Run the SQL from your migration files in `prisma/migrations/`

### Step 5: Seed the Database (Optional)

To create the admin user and sample blogs:

```bash
# Set environment variables locally
vercel env pull .env.local

# Run seed
npm run prisma:seed
```

Or create the admin user manually via Prisma Studio:
```bash
npx prisma studio
```

**Default Admin Credentials (after seeding):**
- Email: `admin@growthmind.ai`
- Password: `admin123`

⚠️ **Change the admin password immediately in production!**

## Option 2: Deploy to Railway

1. Go to [https://railway.app](https://railway.app)
2. Sign up with GitHub
3. Click **New Project** → **Deploy from GitHub**
4. Select your repository
5. Add a PostgreSQL database
6. Add environment variables:
   - `DATABASE_URL` (from Railway PostgreSQL)
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
7. Railway will auto-deploy!

## Option 3: Deploy to Render

1. Go to [https://render.com](https://render.com)
2. Sign up with GitHub
3. Create **New Web Service**
4. Connect your repository
5. Settings:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
6. Add PostgreSQL database
7. Add environment variables
8. Deploy!

## Environment Variables Checklist

Make sure you set these in your deployment platform:

- ✅ `DATABASE_URL` - PostgreSQL connection string
- ✅ `NEXTAUTH_SECRET` - Random secure string (32+ characters)
- ✅ `NEXTAUTH_URL` - Your production URL (e.g., `https://your-app.vercel.app`)

## Post-Deployment Steps

1. ✅ Test your deployed site
2. ✅ Verify database connection
3. ✅ Run migrations
4. ✅ Seed database (optional)
5. ✅ Test authentication
6. ✅ Test admin dashboard
7. ✅ Change default admin password
8. ✅ Set up custom domain (optional)

## Troubleshooting

### Build Fails

- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Make sure `prisma generate` runs (we added `postinstall` script)

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Check if your database allows connections from Vercel IPs
- Some free databases have connection limits

### Authentication Not Working

- Verify `NEXTAUTH_URL` matches your production URL exactly
- Check `NEXTAUTH_SECRET` is set
- Ensure cookies can be set (check browser console)

### Database Migrations Failed

- Run migrations manually using Vercel CLI
- Or use Prisma Studio to check database state

## Custom Domain Setup

1. Go to Vercel project settings
2. Add your domain
3. Follow DNS configuration instructions
4. Update `NEXTAUTH_URL` to your custom domain

## Continuous Deployment

Once set up, Vercel will automatically deploy whenever you push to:
- `main` branch → Production
- Other branches → Preview deployments

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Prisma Deployment: https://www.prisma.io/docs/guides/deployment

---

**Ready to deploy?** Start with Vercel - it's the fastest and easiest option! 🚀

