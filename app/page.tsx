import { Suspense } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { ProductsGridSkeleton } from '@/components/Skeleton';
import { getProducts } from '@/lib/api';

async function ProductsList() {
  const data = await getProducts(12, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to EcomStore
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Discover amazing products at unbeatable prices
        </p>
        <div className="max-w-2xl mx-auto">
          <SearchBar />
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>
        <Suspense fallback={<ProductsGridSkeleton />}>
          <ProductsList />
        </Suspense>
      </section>

      {/* CTA Section */}
      <section className="mt-16 bg-blue-600 text-white rounded-lg p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to shop?</h2>
        <p className="text-lg mb-6">
          Browse our complete collection of products from various categories
        </p>
        <a
          href="/products"
          className="inline-block bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          View All Products
        </a>
      </section>
    </div>
  );
}
