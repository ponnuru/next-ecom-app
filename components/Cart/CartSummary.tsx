'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cartStore';
import { useEffect, useState } from 'react';

export function CartSummary() {
  const [mounted, setMounted] = useState(false);
  const getCartSummary = useCartStore((state) => state.getCartSummary);
  const summary = getCartSummary();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="bg-gray-100 h-32 rounded-lg animate-pulse" />;
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-4">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({summary.itemCount} items)</span>
          <span>${summary.subtotal.toFixed(2)}</span>
        </div>
        {summary.discount > 0 && (
          <div className="flex justify-between text-green-600 font-semibold">
            <span>Discount</span>
            <span>-${summary.discount.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between text-lg font-bold text-gray-900">
          <span>Total</span>
          <span>${summary.total.toFixed(2)}</span>
        </div>
      </div>

      <Link
        href="/cart/checkout"
        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block mb-3"
      >
        Proceed to Checkout
      </Link>

      <Link
        href="/products"
        className="w-full bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors text-center block"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
