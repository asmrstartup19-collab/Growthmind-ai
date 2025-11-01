# GrowthMind AI - Full Stack Marketing Platform

A modern, full-stack marketing automation platform built with Next.js, Prisma, and NextAuth.

## Features

- ✅ User authentication (sign up, sign in)
- ✅ Role-based access control (Admin & User)
- ✅ 5 Theme system (Dark, Light, Blue, Green, Purple)
- ✅ Blog management (Admin can create, publish blogs)
- ✅ App showcase (Admin can add apps)
- ✅ Responsive navigation
- ✅ Admin dashboard for content management
- ✅ User dashboard
- ✅ Modern, beautiful UI with theme support

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS v4

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd growthmind
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Generate a random string (you can use: `openssl rand -base64 32`)
- `NEXTAUTH_URL` - Your app URL (http://localhost:3000 for development)

4. Set up the database:
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database (creates admin user and 15 sample blogs)
npm run prisma:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Account

After seeding, you can log in with:
- **Email**: `admin@growthmind.ai`
- **Password**: `admin123`

**⚠️ Important**: Change the admin password immediately in production!

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard
│   ├── user/              # User dashboard
│   ├── auth/              # Authentication page
│   ├── blogs/             # Blog listing and detail pages
│   ├── features/          # Features page
│   ├── pricing/           # Pricing page
│   └── apps/              # Apps showcase page
├── components/            # React components
├── lib/                   # Utilities and configurations
└── types/                 # TypeScript type definitions

prisma/
├── schema.prisma          # Database schema
└── seed.ts               # Database seed file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:seed` - Seed the database

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Set up your PostgreSQL database (you can use [Vercel Postgres](https://vercel.com/storage/postgres) or [Supabase](https://supabase.com))
5. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify
- Netlify

Make sure to:
1. Set all environment variables
2. Run database migrations before first deploy
3. Set `NEXTAUTH_URL` to your production URL

## Database Migrations

When making schema changes:

1. Update `prisma/schema.prisma`
2. Create a migration: `npm run prisma:migrate`
3. Generate Prisma Client: `npm run prisma:generate`

## Features Overview

### Authentication
- User registration and login
- Secure password hashing with bcrypt
- JWT-based sessions
- Protected routes

### Admin Dashboard
- Create and manage blogs
- Create and manage apps
- View analytics
- Toggle publish status

### User Dashboard
- Personal account information
- Quick links to content
- Profile management

### Theme System
- 5 beautiful themes
- Persistent theme selection
- Smooth transitions

### Blog System
- Rich content blogs
- SEO-friendly URLs
- View tracking
- Excerpt support

### App Showcase
- App listings
- Category filtering
- External links
- Image support

## Security Notes

- Passwords are hashed using bcrypt
- Admin routes are protected
- SQL injection protection via Prisma
- Environment variables for sensitive data
- CSRF protection via NextAuth

## Support

For issues or questions, please open an issue on GitHub.

## License

MIT License
