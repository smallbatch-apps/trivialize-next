# Trivialize Next.js Frontend

Trivialize application frontend built with Next.js.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The application will run on `http://localhost:3001`

## Environment Variables

See `.env.example` for required environment variables.

**Required:**
- `NEXT_PUBLIC_LOCAL_API_HOST` - Backend API URL (default: `http://localhost:3000/api`)

**Optional:**
- `NEXT_PUBLIC_REMOTE_API_HOST` - Production API URL
- `ADMIN_JWT` - Admin JWT token for admin operations

## Development

The project uses:
- **Next.js 14**
- **TypeScript**
- **Tailwind CSS**
- **React Query** for data fetching
