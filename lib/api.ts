export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// API URL configuration
// In production (Vercel): uses internal service routing via /api paths
// In development: uses localhost backend
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 
  (typeof window === 'undefined' 
    ? process.env.BACKEND_API_URL || 'http://localhost:8000'  // SSR/Server-side
    : '/api'  // Client-side in production
  );

export async function getProducts(limit = 12, skip = 0): Promise<ProductsResponse> {
  try {
    const response = await fetch(
      `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
      {
        next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw error;
  }
}

export async function getProductById(id: number): Promise<Product> {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch product: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    throw error;
  }
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  try {
    const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Search error: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error('Failed to search products:', error);
    throw error;
  }
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Category error: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error(`Failed to fetch products for category ${category}:`, error);
    throw error;
  }
}
