'use client';

import Image from 'next/image';
import { useCartStore, CartItem } from '@/lib/stores/cartStore';

interface CartItemCardProps {
  item: CartItem;
}

export function CartItemCard({ item }: CartItemCardProps) {
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const discountedPrice = item.price * (1 - item.discountPercentage / 100);
  const lineTotal = discountedPrice * item.quantity;
  const originalLineTotal = item.price * item.quantity;
  const savings = originalLineTotal - lineTotal;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Product Image */}
        <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-900 text-sm md:text-base">
              {item.title}
            </h3>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-600 hover:text-red-700 font-semibold text-sm"
            >
              Remove
            </button>
          </div>

          {/* Price Section */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-blue-600">
              ${discountedPrice.toFixed(2)}
            </span>
            {item.discountPercentage > 0 && (
              <>
                <span className="text-sm text-gray-400 line-through">
                  ${item.price.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-red-600">
                  Save {item.discountPercentage.toFixed(0)}%
                </span>
              </>
            )}
          </div>

          {/* Quantity and Total */}
          <div className="flex items-center justify-between">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max={item.maxStock}
                value={item.quantity}
                onChange={(e) => {
                  const val = Math.min(Number(e.target.value), item.maxStock);
                  updateQuantity(item.id, Math.max(1, val));
                }}
                className="w-10 text-center border-0 py-1 focus:outline-none text-sm"
              />
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <div className="text-right">
              <div className="font-bold text-gray-900">
                ${lineTotal.toFixed(2)}
              </div>
              {savings > 0 && (
                <div className="text-xs text-green-600">
                  Save ${savings.toFixed(2)}
                </div>
              )}
            </div>
          </div>

          {/* Stock Warning */}
          {item.quantity === item.maxStock && (
            <div className="text-xs text-orange-600 mt-2">
              ⚠ Maximum quantity reached
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
