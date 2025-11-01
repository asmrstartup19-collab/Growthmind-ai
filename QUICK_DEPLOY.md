# Quick Deployment Guide 🚀

## Fast Track to Production (5 Minutes)

### Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Set Up Free Database (2 minutes)

**Choose one:**

#### Option A: Supabase (Recommended)
1. Go to https://supabase.com
2. Sign up (free)
3. Create project
4. Copy connection string from Settings → Database

#### Option B: Neon
1. Go to https://neon.tech
2. Sign up (free)
3. Create project
4. Copy connection string

### Step 3: Deploy to Vercel (3 minutes)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your repository
5. Add Environment Variables:
   ```
   DATABASE_URL=your-database-connection-string
   NEXTAUTH_SECRET=your-random-secret-here
   NEXTAUTH_URL=https://your-project.vercel.app
   ```
   
   **Generate NEXTAUTH_SECRET:**
   - Run: `openssl rand -base64 32`
   - Or visit: https://generate-secret.vercel.app/32

6. Click **Deploy**

### Step 4: Run Database Migrations

After deployment, open Vercel dashboard → Your project → Settings → Environment Variables → Download to `.env.local`, then:

```bash
npx prisma migrate deploy
```

Or use Vercel CLI:
```bash
npm i -g vercel
vercel login
vercel link
vercel env pull .env.local
npx prisma migrate deploy
```

### Step 5: Seed Database (Optional)

```bash
npm run prisma:seed
```

**Default Admin:**
- Email: `admin@growthmind.ai`
- Password: `admin123`
- ⚠️ **Change immediately in production!**

---

## That's It! 🎉

Your site is now live at: `https://your-project.vercel.app`

---

## Need Help?

- See `DEPLOYMENT.md` for detailed instructions
- Vercel Docs: https://vercel.com/docs
- Check build logs in Vercel dashboard if issues occur

