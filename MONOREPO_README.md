# E-Commerce Application (Next.js + FastAPI Monorepo)

A full-stack e-commerce application with a Next.js 16 frontend and FastAPI backend, organized as a single repository for easy deployment and management.

## 📁 Project Structure

```
next-ecom-app/
├── 🌐 Frontend (Next.js 16)
│   ├── app/                          # Next.js app router
│   ├── components/                   # React components
│   ├── lib/                          # Utilities & API client
│   ├── package.json
│   └── tsconfig.json
│
├── 📦 Backend (FastAPI)
│   └── ecom-fastapi-backend/
│       ├── main.py                   # FastAPI application
│       ├── models.py                 # Pydantic models
│       ├── dummyjson_client.py      # External API client
│       ├── requirements.txt          # Python dependencies
│       ├── venv/                     # Virtual environment (not committed)
│       └── README.md                 # Backend documentation
│
├── 📄 Configuration Files
│   ├── .env.local                    # Environment variables
│   ├── .gitignore
│   ├── start-dev.sh                  # Quick start script
│   └── README.md                     # This file
```

## 🚀 Quick Start

### Option 1: Automated Start (Recommended)

```bash
./start-dev.sh
```

This script will:
- ✅ Set up Python virtual environment (if needed)
- ✅ Install Python dependencies
- ✅ Start FastAPI backend on `http://localhost:8000`
- ✅ Start Next.js frontend on `http://localhost:3000`

**Logs:**
- Backend logs: `backend.log`
- Frontend logs: Displayed in terminal

---

### Option 2: Manual Start

#### Terminal 1 - Start Backend

```bash
cd ecom-fastapi-backend

# Create virtual environment (first time only)
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Start server
python main.py
```

Backend will be available at: **http://localhost:8000**

#### Terminal 2 - Start Frontend

```bash
npm install  # First time only
npm run dev
```

Frontend will be available at: **http://localhost:3000**

---

## 🔧 Configuration

### Environment Variables

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### API Configuration

The FastAPI backend configuration is in `ecom-fastapi-backend/main.py`:

- **Host:** `0.0.0.0` (accessible from anywhere)
- **Port:** `8000`
- **CORS:** Enabled for all origins (update for production)

---

## 🌐 API Endpoints

All endpoints are hosted at `http://localhost:8000`

### Available Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/products` | Get all products (paginated) |
| GET | `/products/{id}` | Get product by ID |
| GET | `/products/search` | Search products by query |
| GET | `/products/category/{name}` | Get products by category |

**Query Parameters:**
- `limit`: Number of products (default: 12, max: 100)
- `skip`: Pagination offset (default: 0)
- `q`: Search query (for search endpoint)

### Interactive API Docs

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

---

## 📦 Dependencies

### Frontend (Next.js)

```json
{
  "next": "16.5.3",
  "react": "19",
  "typescript": "^5",
  "tailwindcss": "^3",
  "zustand": "^4"
}
```

### Backend (FastAPI)

```
fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.0
python-multipart==0.0.6
httpx==0.25.2
```

---

## 🎯 Features

### Frontend
- ✅ Product listing with pagination
- ✅ Product details page
- ✅ Shopping cart (Zustand store + localStorage)
- ✅ Checkout form
- ✅ Order confirmation
- ✅ Real-time stock availability
- ✅ Quick add to cart buttons
- ✅ Cart badge with item count
- ✅ Search functionality
- ✅ Category filtering

### Backend
- ✅ API proxy to DummyJSON
- ✅ Type-safe Pydantic models
- ✅ Async/await for performance
- ✅ CORS middleware
- ✅ Error handling & logging
- ✅ Interactive API documentation

---

## 🛠️ Build & Deployment

### Production Build

```bash
# Build Next.js app
npm run build

# Start production server
npm start
```

Backend (same as development):
```bash
cd ecom-fastapi-backend
source venv/bin/activate
python main.py
```

### Docker Deployment

Create `Dockerfile` for frontend and `Dockerfile` for backend, or use Docker Compose for both.

---

## 📝 Development Workflow

### Adding a New Feature

1. **Backend:** Add endpoint in `ecom-fastapi-backend/main.py`
2. **Models:** Define Pydantic models in `ecom-fastapi-backend/models.py`
3. **Frontend:** Create API call in `lib/api.ts`
4. **UI:** Build components in `components/`
5. **Test:** Verify with API docs at http://localhost:8000/docs

### File Modifications

- **Components:** `app/` and `components/`
- **API Client:** `lib/api.ts`
- **State Management:** `lib/stores/cartStore.ts`
- **Backend Routes:** `ecom-fastapi-backend/main.py`
- **Backend Models:** `ecom-fastapi-backend/models.py`

---

## 🐛 Troubleshooting

### "Port 3000 already in use"
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Port 8000 already in use"
Same as above, replace `3000` with `8000`

### "Cannot connect to backend"
1. Verify backend is running: `curl http://localhost:8000/health`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Restart both servers

### "Python venv not activating"
```bash
cd ecom-fastapi-backend
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows
```

### "Module not found errors"
```bash
# Reinstall dependencies
cd ecom-fastapi-backend
pip install -r requirements.txt --force-reinstall
```

---

## 📚 Additional Resources

- **Next.js Docs:** https://nextjs.org/docs
- **FastAPI Docs:** https://fastapi.tiangolo.com/
- **Zustand Docs:** https://github.com/pmndrs/zustand
- **Tailwind CSS:** https://tailwindcss.com/

---

## 📄 License

MIT

---

## 👤 Authors

Created with Copilot SDK in VS Code

---

**Happy coding! 🚀**
