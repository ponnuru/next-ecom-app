import { Suspense } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { ProductsGridSkeleton } from '@/components/Skeleton';
import { ProductsListComponent } from './products-list';

export const instant = false;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">All Products</h1>
        <div className="max-w-2xl">
          <SearchBar />
        </div>
      </section>

      <section>
        <Suspense fallback={<ProductsGridSkeleton />}>
          <ProductsListComponent page={page} />
        </Suspense>
      </section>
    </div>
  );
}
