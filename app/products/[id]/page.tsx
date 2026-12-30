import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getProductById, getProducts } from '@/lib/api';
import { AddToCartButton } from '@/components/Cart/AddToCartButton';
import { StockDisplay } from '@/components/Product/StockDisplay';
import { StockStatus } from '@/components/Product/StockStatus';

export async function generateStaticParams() {
  try {
    const data = await getProducts(100, 0);
    const params = data.products.map((product) => ({
      id: product.id.toString(),
    }));
    
    // Ensure we return at least one param for build-time validation
    return params.length > 0 ? params : [{ id: '1' }];
  } catch (error) {
    console.error('Failed to generate static params:', error);
    // Return at least one fallback param to pass build validation
    return [{ id: '1' }];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const product = await getProductById(parseInt(id, 10));
    return {
      title: `${product.title} - EcomStore`,
      description: product.description,
    };
  } catch (error) {
    return {
      title: 'Product Not Found - EcomStore',
    };
  }
}

async function ProductDetails({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) {
  const { id } = await paramsPromise;
  
  try {
    const product = await getProductById(parseInt(id, 10));
    const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

    return (
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/products" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Products
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(0, 4).map((image, idx) => (
                  <div key={idx} className="relative h-24 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-80">
                    <Image
                      src={image}
                      alt={`${product.title} - ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-gray-500 uppercase tracking-wider">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{product.title}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-yellow-400 text-xl">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>
                    {i < Math.round(product.rating) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="text-gray-600">({product.rating}/5)</span>
            </div>

            {/* Price */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-blue-600">${discountedPrice}</span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
                    <span className="text-lg font-bold text-red-600">Save {product.discountPercentage.toFixed(0)}%</span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Brand</p>
                <p className="text-lg font-semibold text-gray-900">{product.brand}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Stock Available</p>
                <StockDisplay productId={product.id} originalStock={product.stock} />
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <StockStatus productId={product.id} originalStock={product.stock} />
            </div>

            {/* Add to Cart Button */}
            <div className="mb-8">
              <AddToCartButton product={product} />
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Why Shop With Us?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Free shipping on orders over $50</li>
                <li>✓ 30-day money-back guarantee</li>
                <li>✓ 24/7 customer support</li>
                <li>✓ Authentic products guaranteed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Failed to load product:', error);
    notFound();
  }
}

function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="h-6 bg-gray-200 rounded w-32 animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative w-full h-96 bg-gray-200 rounded-lg animate-pulse" />
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse" />
          <div className="h-32 bg-gray-200 rounded animate-pulse" />
          <div className="h-20 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails paramsPromise={params} />
    </Suspense>
  );
}
