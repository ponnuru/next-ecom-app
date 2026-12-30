"""
DummyJSON API client for fetching product data
"""
import httpx
from typing import Dict, Any

DUMMYJSON_BASE_URL = "https://dummyjson.com"

async def fetch_from_dummyjson(endpoint: str) -> Dict[str, Any]:
    """Fetch data from DummyJSON API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{DUMMYJSON_BASE_URL}{endpoint}")
            response.raise_for_status()
            return response.json()
    except httpx.HTTPError as e:
        print(f"Error fetching from DummyJSON: {e}")
        raise

async def get_products(limit: int = 12, skip: int = 0) -> Dict[str, Any]:
    """Fetch products from DummyJSON"""
    return await fetch_from_dummyjson(f"/products?limit={limit}&skip={skip}")

async def get_product_by_id(product_id: int) -> Dict[str, Any]:
    """Fetch single product from DummyJSON"""
    return await fetch_from_dummyjson(f"/products/{product_id}")

async def search_products(query: str) -> Dict[str, Any]:
    """Search products on DummyJSON"""
    return await fetch_from_dummyjson(f"/products/search?q={query}")

async def get_products_by_category(category: str) -> Dict[str, Any]:
    """Fetch products by category from DummyJSON"""
    return await fetch_from_dummyjson(f"/products/category/{category}")
