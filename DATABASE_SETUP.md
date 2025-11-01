# Database Setup Guide

## Quick Fix for "Can't reach database server" Error

The application is now configured to handle database connection errors gracefully. However, to use the full features, you'll need to set up a database.

## Option 1: Use a Free Cloud Database (Recommended for Quick Start)

### Using Supabase (Free PostgreSQL)
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for free
3. Create a new project
4. Go to Project Settings → Database
5. Copy the "Connection string" (URI format)
6. Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

### Using Neon (Free PostgreSQL)
1. Go to [https://neon.tech](https://neon.tech)
2. Sign up for free
3. Create a new project
4. Copy the connection string
5. Update your `.env` file with the connection string

## Option 2: Local PostgreSQL Setup

### Windows
1. Download PostgreSQL from [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/)
2. Install PostgreSQL (remember the password you set)
3. Update `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@localhost:5432/growthmind?schema=public"
   ```
4. Create the database:
   ```sql
   CREATE DATABASE growthmind;
   ```

### macOS (using Homebrew)
```bash
brew install postgresql@14
brew services start postgresql@14
createdb growthmind
```

Update `.env`:
```env
DATABASE_URL="postgresql://[YOUR-USERNAME]@localhost:5432/growthmind?schema=public"
```

### Linux
```bash
sudo apt-get install postgresql postgresql-contrib
sudo -u postgres createdb growthmind
```

## After Setting Up Database

1. **Update `.env` file** with your correct `DATABASE_URL`

2. **Generate Prisma Client**:
   ```bash
   npm run prisma:generate
   ```

3. **Run Migrations**:
   ```bash
   npm run prisma:migrate
   ```

4. **Seed the Database** (Optional - adds sample data):
   ```bash
   npm run prisma:seed
   ```

5. **Restart the Development Server**:
   ```bash
   npm run dev
   ```

## Current Behavior

The application will now:
- ✅ Show a helpful error message instead of crashing when database is unavailable
- ✅ Display instructions for setting up the database
- ✅ Allow the rest of the site to work (home, features, pricing pages)

## Testing Without Database

You can test the application without a database - pages that don't require database access will work fine:
- Home page ✅
- Features page ✅
- Pricing page ✅
- Auth page ✅
- Blogs page (shows error message) ⚠️
- Apps page (shows error message) ⚠️

## Troubleshooting

### "Can't reach database server"
- Verify PostgreSQL is running: `pg_isready` or check services
- Check the `DATABASE_URL` in `.env` matches your setup
- Ensure the database exists
- Check firewall settings if using remote database

### Connection timeout
- Verify the host and port in `DATABASE_URL`
- Check if PostgreSQL is listening on the correct port (default: 5432)
- For cloud databases, ensure your IP is whitelisted

### Authentication failed
- Verify username and password in `DATABASE_URL`
- Check PostgreSQL user permissions

