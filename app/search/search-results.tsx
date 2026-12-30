import { ProductCard } from '@/components/ProductCard';
import { searchProducts } from '@/lib/api';

export async function SearchResultsList({ query }: { query: string }) {
  try {
    const data = await searchProducts(query);

    if (data.products.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No products found for "{query}"</p>
          <p className="text-gray-500 mt-2">Try searching with different keywords</p>
        </div>
      );
    }

    return (
      <>
        <p className="text-gray-600 mb-6">
          Found {data.products.length} product{data.products.length !== 1 ? 's' : ''} for "{query}"
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </>
    );
  } catch (error) {
    console.error('Search error:', error);
    return (
      <div className="text-center py-12">
        <p className="text-red-600 text-lg">Error searching products. Please try again.</p>
      </div>
    );
  }
}
