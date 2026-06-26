'use client';

import { useState } from 'react';
import { fmtPrice } from '../lib/fmtPrice';
import { useCart } from './CartContext';
import { useToast } from './Toast';

export default function ProductModal({ product, onClose }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const showToast = useToast();

  if (!product) return null;

  function handleAdd() {
    addToCart(product, qty);
    showToast(product.name + ' added to bag', 'success');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/88 z-[2000] flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-panel border border-lineLight max-w-[560px] w-full max-h-[90vh] overflow-y-auto p-9 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-panelLight border border-lineLight w-8 h-8 cursor-pointer text-bone flex items-center justify-center hover:border-heat hover:text-heat"
          aria-label="Close"
        >
          &times;
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-[260px] object-cover mb-6 border border-lineLight"
        />
        <h3 className="text-[1.7rem] text-bone mb-1 font-display">{product.name}</h3>
        <div className="text-[1.3rem] text-heat font-semibold mb-4 font-mono">
          {product.old_price && (
            <del className="text-sm text-stone mr-2 font-normal">{fmtPrice(product.old_price)}</del>
          )}
          {fmtPrice(product.price)}
        </div>
        <p className="text-boneDim leading-relaxed mb-2">{product.description}</p>

        <div className="flex items-center gap-5 my-6">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-8 h-8 border border-lineLight bg-none text-bone text-base cursor-pointer flex items-center justify-center hover:border-heat hover:text-heat"
          >
            -
          </button>
          <span className="text-base font-semibold min-w-[24px] text-center font-mono">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-8 h-8 border border-lineLight bg-none text-bone text-base cursor-pointer flex items-center justify-center hover:border-heat hover:text-heat"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          className="w-full bg-heat text-ink py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
