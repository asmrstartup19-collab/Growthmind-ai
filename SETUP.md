# Quick Setup Guide

## Fix "Internal Server Error"

The error is likely due to missing environment variables. Follow these steps:

### 1. Create `.env` file in the root directory

Create a file named `.env` in the root directory (`d:\growthmind\.env`) with the following content:

```env
# Database - Update with your PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/growthmind?schema=public"

# NextAuth - Required for authentication
NEXTAUTH_URL="http://localhost:3001"
NEXTAUTH_SECRET="dev-secret-key-change-this-in-production-use-random-string"
```

**To generate a secure NEXTAUTH_SECRET, run:**
```bash
openssl rand -base64 32
```
Or use any random string for development.

### 2. Set up the database

If you haven't set up the database yet:

```bash
# Generate Prisma Client
npm run prisma:generate

# Create database (if using local PostgreSQL)
# Then run migrations
npm run prisma:migrate

# Seed with sample data (optional)
npm run prisma:seed
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Access the application

Open: http://localhost:3001

---

## Troubleshooting

### If you still see "Internal Server Error":

1. **Check the terminal/console** for specific error messages
2. **Verify DATABASE_URL** - Make sure your PostgreSQL database is running and accessible
3. **Verify NEXTAUTH_SECRET** - Must be set (even if just a placeholder for development)
4. **Verify NEXTAUTH_URL** - Must match the URL you're accessing (http://localhost:3001)

### For development without a database:

If you want to run the app without a database initially, you can:
1. Comment out database calls temporarily
2. Or use a mock/in-memory database for testing
3. Or set up a free PostgreSQL database at [Supabase](https://supabase.com) or [Neon](https://neon.tech)

---

## Quick Environment Variables

For **quick testing**, you can set these in your terminal before running `npm run dev`:

**Windows PowerShell:**
```powershell
$env:NEXTAUTH_SECRET="dev-secret-123"
$env:NEXTAUTH_URL="http://localhost:3001"
$env:DATABASE_URL="postgresql://user:password@localhost:5432/growthmind"
npm run dev
```

**Windows CMD:**
```cmd
set NEXTAUTH_SECRET=dev-secret-123
set NEXTAUTH_URL=http://localhost:3001
set DATABASE_URL=postgresql://user:password@localhost:5432/growthmind
npm run dev
```

**Linux/Mac:**
```bash
export NEXTAUTH_SECRET="dev-secret-123"
export NEXTAUTH_URL="http://localhost:3001"
export DATABASE_URL="postgresql://user:password@localhost:5432/growthmind"
npm run dev
```

---

## Default Admin Credentials (after seeding)

- **Email**: `admin@growthmind.ai`
- **Password**: `admin123`

⚠️ **Change these immediately in production!**

