import { Suspense } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { ProductsGridSkeleton } from '@/components/Skeleton';
import { SearchResultsList } from './search-results';

export const instant = false;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || '';

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Search Results</h1>
        <div className="max-w-2xl">
          <SearchBar />
        </div>
      </section>

      <section>
        {query ? (
          <Suspense fallback={<ProductsGridSkeleton />}>
            <SearchResultsList query={query} />
          </Suspense>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Enter a search query to find products</p>
          </div>
        )}
      </section>
    </div>
  );
}
