'use client';

import { Product } from '@/lib/api';
import { useCartStore } from '@/lib/stores/cartStore';
import { useState, useMemo } from 'react';

interface AddToCartButtonProps {
  product: Product;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function AddToCartButton({
  product,
  variant = 'primary',
  className = '',
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [showFeedback, setShowFeedback] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  
  const cartQuantity = useCartStore((state) => {
    const cartItem = state.items.find((item) => item.id === product.id);
    return cartItem?.quantity || 0;
  });

  const availableStock = useMemo(() => {
    return product.stock - cartQuantity;
  }, [product.stock, cartQuantity]);

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= availableStock) {
      addItem(
        {
          id: product.id,
          title: product.title,
          price: product.price,
          discountPercentage: product.discountPercentage,
          thumbnail: product.thumbnail,
          maxStock: product.stock,
        },
        quantity
      );
      setQuantity(1);
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 2000);
    }
  };

  if (availableStock === 0) {
    return (
      <button
        disabled
        className={`w-full bg-gray-400 text-white font-bold py-3 px-6 rounded-lg opacity-50 cursor-not-allowed ${className}`}
      >
        Out of Stock
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 text-gray-600 hover:bg-gray-100"
          >
            −
          </button>
          <input
            type="number"
            min="1"
            max={availableStock}
            value={quantity}
            onChange={(e) => {
              const val = Math.min(Number(e.target.value), availableStock);
              setQuantity(Math.max(1, val));
            }}
            className="w-12 text-center border-0 py-2 focus:outline-none"
          />
          <button
            onClick={() => setQuantity(Math.min(availableStock, quantity + 1))}
            className="px-3 py-2 text-gray-600 hover:bg-gray-100"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={quantity > availableStock}
          className={`flex-1 font-bold py-3 px-6 rounded-lg transition-colors ${
            variant === 'primary'
              ? 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          } ${className}`}
        >
          Add to Cart
        </button>
      </div>
      {showFeedback && (
        <div className="text-green-600 text-sm font-semibold text-center animate-pulse">
          ✓ Added to cart!
        </div>
      )}
      {availableStock < product.stock && (
        <div className="text-sm text-blue-600 font-medium text-center">
          {availableStock} of {product.stock} available
        </div>
      )}
    </div>
  );
}
