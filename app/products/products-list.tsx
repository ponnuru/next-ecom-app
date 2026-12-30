import { ProductCard } from '@/components/ProductCard';
import { Pagination } from '@/components/Pagination';
import { getProducts } from '@/lib/api';

const ITEMS_PER_PAGE = 12;

export async function ProductsListComponent({ page }: { page: number }) {
  const skip = (page - 1) * ITEMS_PER_PAGE;
  const data = await getProducts(ITEMS_PER_PAGE, skip);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalItems={data.total}
        itemsPerPage={ITEMS_PER_PAGE}
        basePath="/products"
      />
    </>
  );
}
