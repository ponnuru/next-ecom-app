import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/api';
import { QuickAddButton } from './Product/QuickAddButton';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden h-full flex flex-col">
      <Link href={`/products/${product.id}`} className="flex-1 flex flex-col cursor-pointer">
        {/* Product Image */}
        <div className="relative w-full h-48 bg-gray-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
            priority={false}
          />
          {product.discountPercentage > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{product.discountPercentage.toFixed(0)}%
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-grow">
          <div className="mb-2">
            <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category}</p>
            <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-blue-600">
              {product.title}
            </h3>
          </div>

          <p className="text-xs text-gray-600 line-clamp-2 mb-3 flex-grow">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>
                  {i < Math.round(product.rating) ? '★' : '☆'}
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-600">({product.rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-blue-600">${discountedPrice}</span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-gray-400 line-through">${product.price.toFixed(2)}</span>
            )}
          </div>

          {/* Stock Status */}
          <div className="text-xs font-medium mb-3">
            {product.stock > 0 ? (
              <span className="text-green-600">In Stock ({product.stock})</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick Add Button */}
      <div className="px-4 pb-4">
        <QuickAddButton product={product} />
      </div>
    </div>
  );
}
