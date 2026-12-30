# Vercel Deployment Configuration

This project is configured to deploy on Vercel with multiple services (monorepo setup).

## Architecture

The application consists of two services:

### 1. Frontend Service
- **Name**: `frontend`
- **Root**: `.` (repository root)
- **Framework**: Next.js 16
- **Public**: Yes (serves all public routes)
- **Routes**: All routes except `/api/*`

### 2. Backend Service
- **Name**: `backend`
- **Root**: `ecom-fastapi-backend/`
- **Framework**: FastAPI (Python)
- **Public**: No (internal only, accessed via `/api/*` rewrites)
- **Routes**: 
  - `GET /products` - Get all products with pagination
  - `GET /products/search?q=query` - Search products
  - `GET /products/category/{category}` - Get products by category
  - `GET /products/{id}` - Get product by ID
  - `GET /health` - Health check
  - `GET /` - API info

## Service Binding

The frontend service includes a binding to the backend service:
- **Binding Name**: `BACKEND_API_URL`
- **Purpose**: Provides the internal URL for server-side API calls
- **Usage**: Available in Next.js code via `process.env.BACKEND_API_URL`

## Public Routes vs Internal Routes

### Public Routes (Frontend)
- `/` - Home page
- `/products` - Products listing
- `/products/[id]` - Product details
- `/search` - Search page
- `/cart` - Shopping cart
- `/cart/checkout` - Checkout page
- `/cart/success` - Order confirmation

### Internal Routes (Backend - via `/api/*` prefix)
- `/api/products` → `backend/products`
- `/api/products/search` → `backend/products/search`
- `/api/products/category/{category}` → `backend/products/category/{category}`
- `/api/products/{id}` → `backend/products/{id}`

## How API Calls Work

### Client-Side Requests (Browser)
Requests go to `/api/*` paths which Vercel routes to the backend service:
```
Browser → /api/products → Vercel Routing → backend:8000/products
```

### Server-Side Requests (During Build/SSR)
Next.js uses the `BACKEND_API_URL` environment variable injected by the binding:
```
Next.js (SSR) → process.env.BACKEND_API_URL/products → backend service
```

## Configuration Files

### `vercel.json`
Main configuration file defining services, rewrites, and bindings. Key sections:

1. **Services**: Defines the frontend and backend
2. **Rewrites**: Routes `/api/*` paths to backend service
3. **Bindings**: Injects `BACKEND_API_URL` into frontend

### `.env.example` & `.env.local`
Environment variables for development:
- `NEXT_PUBLIC_API_URL`: Client-side API URL (dev: `http://localhost:8000`)
- `BACKEND_API_URL`: Server-side API URL (dev: `http://localhost:8000`)

## Deployment Steps

1. **Connect Repository**
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository

2. **Configure Project**
   - Vercel automatically detects `vercel.json`
   - Services are automatically configured

3. **Environment Variables** (if needed)
   - In Vercel project settings, add any additional environment variables
   - For this project, Vercel handles internal service communication automatically

4. **Deploy**
   - Push to main branch to trigger automatic deployment
   - Vercel deploys both services as a single project
   - Backend is automatically built with Python runtime
   - Frontend is built with Next.js

## Local Development

### Using `vercel dev`
```bash
# Install Vercel CLI
npm install -g vercel

# Run all services locally with Vercel environment
vercel dev
```

This command:
- Runs all services together
- Automatically injects binding variables
- Routes `/api/*` to backend
- Mimics production routing

### Using Separate Commands (Alternative)
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
npm run backend:dev
```

Note: When running separately, ensure `NEXT_PUBLIC_API_URL=http://localhost:8000`

## Important Notes

1. **Service Names Matter**: The names defined in `services` are used in rewrites and bindings
2. **Binding Variables**: Only available server-side (builds, SSR, API routes), not client-side
3. **Build Order**: Vercel builds services in dependency order (frontend depends on backend for bindings)
4. **Backend is Internal**: The backend service is not publicly accessible by its URL; it's only reachable via rewrites
5. **CORS**: Backend has CORS middleware configured for development; Vercel handles CORS differently

## Troubleshooting

### "API not found" errors
- Check that `/api/*` paths are defined in `vercel.json` rewrites
- Verify backend service is building successfully
- Check backend logs in Vercel dashboard

### Frontend build failures
- Ensure `BACKEND_API_URL` environment variable is set
- Check that backend service builds before frontend
- Verify dependencies in `ecom-fastapi-backend/requirements.txt`

### Backend not starting
- Check Python runtime version matches your code
- Verify `requirements.txt` has all dependencies
- Check `api.py` is properly formatted

## References

- [Vercel Services Documentation](https://vercel.com/docs/services)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
