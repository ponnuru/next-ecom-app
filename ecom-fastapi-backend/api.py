"""
Vercel Serverless Function Handler for FastAPI
This wraps the FastAPI app for Vercel's serverless environment
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import Product, ProductsResponse
from dummyjson_client import (
    get_products,
    get_product_by_id,
    search_products,
    get_products_by_category,
)
import logging
from fastapi import HTTPException, Query

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="E-Commerce API",
    description="FastAPI backend for e-commerce application",
    version="1.0.0"
)

# CORS middleware to allow requests from Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update with specific domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["root"])
async def root():
    """Root endpoint"""
    return {
        "message": "E-Commerce API Server",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health", tags=["health"])
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

@app.get("/products", response_model=ProductsResponse, tags=["products"])
async def get_all_products(
    limit: int = Query(12, ge=1, le=100),
    skip: int = Query(0, ge=0)
):
    """
    Get all products with pagination
    
    - **limit**: Number of products to return (default: 12, max: 100)
    - **skip**: Number of products to skip (default: 0)
    """
    try:
        logger.info(f"Fetching products - limit: {limit}, skip: {skip}")
        data = await get_products(limit=limit, skip=skip)
        return ProductsResponse(**data)
    except Exception as e:
        logger.error(f"Error fetching products: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch products")

@app.get("/products/search", response_model=ProductsResponse, tags=["products"])
async def search_products_endpoint(q: str = Query(..., min_length=1)):
    """
    Search products by query
    
    - **q**: Search query (required)
    """
    try:
        logger.info(f"Searching products - query: {q}")
        data = await search_products(query=q)
        return ProductsResponse(**data)
    except Exception as e:
        logger.error(f"Error searching products: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to search products")

@app.get("/products/category/{category}", response_model=ProductsResponse, tags=["products"])
async def get_category_products(category: str):
    """
    Get products by category
    
    - **category**: Product category (e.g., 'electronics', 'clothing')
    """
    try:
        logger.info(f"Fetching products - category: {category}")
        data = await get_products_by_category(category=category)
        return ProductsResponse(**data)
    except Exception as e:
        logger.error(f"Error fetching category products: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch category products")

@app.get("/products/{product_id}", response_model=Product, tags=["products"])
async def get_product(product_id: int):
    """
    Get a single product by ID
    
    - **product_id**: The product ID
    """
    try:
        logger.info(f"Fetching product - ID: {product_id}")
        data = await get_product_by_id(product_id=product_id)
        return Product(**data)
    except Exception as e:
        logger.error(f"Error fetching product {product_id}: {str(e)}")
        raise HTTPException(status_code=404, detail="Product not found")

# Export the app for Vercel serverless handler
__all__ = ["app"]
