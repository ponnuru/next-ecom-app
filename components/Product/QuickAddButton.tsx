'use client';

import { Product } from '@/lib/api';
import { useCartStore } from '@/lib/stores/cartStore';
import { useState } from 'react';

interface QuickAddButtonProps {
  product: Product;
  onClose?: () => void;
}

export function QuickAddButton({ product, onClose }: QuickAddButtonProps) {
  const [showFeedback, setShowFeedback] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.stock > 0) {
      addItem(
        {
          id: product.id,
          title: product.title,
          price: product.price,
          discountPercentage: product.discountPercentage,
          thumbnail: product.thumbnail,
          maxStock: product.stock,
        },
        1
      );

      setShowFeedback(true);
      setTimeout(() => {
        setShowFeedback(false);
        if (onClose) onClose();
      }, 1500);
    }
  };

  if (product.stock === 0) {
    return (
      <button
        disabled
        className="w-full bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg opacity-50 cursor-not-allowed text-sm"
      >
        Out of Stock
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={handleQuickAdd}
        className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-2"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        Quick Add
      </button>
      {showFeedback && (
        <div className="absolute inset-0 bg-green-500 text-white rounded-lg flex items-center justify-center font-semibold text-sm animate-pulse">
          ✓ Added!
        </div>
      )}
    </div>
  );
}
