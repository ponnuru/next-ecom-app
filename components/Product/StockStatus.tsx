'use client';

import { useCartStore } from '@/lib/stores/cartStore';

interface StockStatusProps {
  productId: number;
  originalStock: number;
}

export function StockStatus({ productId, originalStock }: StockStatusProps) {
  const availableStock = useCartStore((state) => {
    const cartItem = state.items.find((item) => item.id === productId);
    return originalStock - (cartItem?.quantity || 0);
  });

  if (availableStock > 0) {
    return (
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-green-700 font-semibold">✓ In Stock - Ready to ship</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
      <p className="text-red-700 font-semibold">✗ Out of Stock</p>
    </div>
  );
}
