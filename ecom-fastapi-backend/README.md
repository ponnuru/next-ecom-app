# E-Commerce FastAPI Backend

A FastAPI backend service for the Next.js e-commerce application. This server proxies requests to the DummyJSON API and provides typed endpoints.

## Features

- ✅ FastAPI with async/await support
- ✅ CORS enabled for frontend communication
- ✅ Type-safe request/response models (Pydantic)
- ✅ Comprehensive API documentation (Swagger UI)
- ✅ Request validation and error handling
- ✅ Logging for debugging
- ✅ Health check endpoint

## Project Structure

```
ecom-fastapi-backend/
├── main.py                 # Main FastAPI application
├── models.py              # Pydantic data models
├── dummyjson_client.py   # DummyJSON API client
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## Installation

### Prerequisites
- Python 3.8+
- pip

### Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Server

### Development Mode (with auto-reload)
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

The server will start at `http://localhost:8000`

## API Endpoints

### Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Available Endpoints

#### Health Check
```
GET /health
Response: { "status": "healthy" }
```

#### Get All Products
```
GET /products?limit=12&skip=0
Query Parameters:
  - limit: Number of products (1-100, default: 12)
  - skip: Offset for pagination (default: 0)

Response: ProductsResponse
{
  "products": [...],
  "total": 194,
  "skip": 0,
  "limit": 12
}
```

#### Get Product by ID
```
GET /products/{product_id}
Response: Product
{
  "id": 1,
  "title": "Product Name",
  "description": "...",
  "price": 29.99,
  "discountPercentage": 10,
  "rating": 4.5,
  "stock": 50,
  "brand": "Brand Name",
  "category": "electronics",
  "thumbnail": "https://...",
  "images": [...]
}
```

#### Search Products
```
GET /products/search?q=laptop
Query Parameters:
  - q: Search query (required)

Response: ProductsResponse
```

#### Get Products by Category
```
GET /products/category/{category}
Response: ProductsResponse
```

## Data Models

### Product
```typescript
{
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}
```

### ProductsResponse
```typescript
{
  products: Product[]
  total: number
  skip: number
  limit: number
}
```

## Configuration

### CORS Settings
Currently allows all origins (`allow_origins=["*"]`). For production, update to:
```python
allow_origins=["https://yourdomain.com"]
```

### Environment Variables
Can be added for:
- API base URL
- Port configuration
- Logging level
- DummyJSON API key (if needed)

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200`: Success
- `400`: Bad request (validation error)
- `404`: Resource not found
- `500`: Server error

Error response format:
```json
{
  "detail": "Error message"
}
```

## Connecting to Next.js Frontend

Update the API base URL in `lib/api.ts`:

```typescript
const BASE_URL = 'http://localhost:8000'; // Changed from DummyJSON URL
```

All API calls will now go through the FastAPI backend.

## Development Tips

1. **View API Docs**: http://localhost:8000/docs
2. **Test Endpoints**: Use the Swagger UI interactive interface
3. **Monitor Logs**: Check terminal output for request logs
4. **Debug**: Enable debug logging in main.py

## Deployment

### Docker Deployment
```bash
docker build -t ecom-api .
docker run -p 8000:8000 ecom-api
```

### Cloud Deployment
- Heroku, Railway, Render, AWS, GCP, etc.
- Remember to set environment variables and CORS origins

## Future Enhancements

- [ ] Database integration (PostgreSQL)
- [ ] User authentication (JWT)
- [ ] Order management endpoints
- [ ] Inventory management
- [ ] Admin endpoints
- [ ] Caching (Redis)
- [ ] Rate limiting
- [ ] Request/response logging middleware
- [ ] API versioning

## Troubleshooting

### Port already in use
```bash
# Change port
uvicorn main:app --port 8001
```

### CORS errors
Check that the frontend URL is in the `allow_origins` list

### Module not found
```bash
pip install -r requirements.txt
```

## License

MIT
