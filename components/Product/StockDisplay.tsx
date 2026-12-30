'use client';

import { useCartStore } from '@/lib/stores/cartStore';

interface StockDisplayProps {
  productId: number;
  originalStock: number;
}

export function StockDisplay({ productId, originalStock }: StockDisplayProps) {
  const availableStock = useCartStore((state) => {
    const cartItem = state.items.find((item) => item.id === productId);
    return originalStock - (cartItem?.quantity || 0);
  });

  const inCart = useCartStore((state) => {
    const cartItem = state.items.find((item) => item.id === productId);
    return cartItem?.quantity || 0;
  });

  return (
    <div>
      <p className="text-lg font-semibold text-gray-900">
        {availableStock} units
      </p>
      {inCart > 0 && (
        <p className="text-sm text-blue-600 font-medium">
          ({inCart} in your cart)
        </p>
      )}
    </div>
  );
}
