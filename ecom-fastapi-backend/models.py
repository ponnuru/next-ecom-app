from pydantic import BaseModel
from typing import List

class Product(BaseModel):
    id: int
    title: str
    description: str
    price: float
    discountPercentage: float
    rating: float
    stock: int
    brand: str
    category: str
    thumbnail: str
    images: List[str] = []

class ProductsResponse(BaseModel):
    products: List[Product]
    total: int
    skip: int
    limit: int
