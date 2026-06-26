'use client';

import { fmtPrice } from '../lib/fmtPrice';

export default function ProductCard({ product, onOpen }) {
  return (
    <div
      className="bg-panel border border-lineLight overflow-hidden transition-all duration-300 cursor-pointer hover:border-heatDim hover:-translate-y-1 relative group"
      onClick={() => onOpen(product)}
    >
      <div className="relative h-[260px] bg-groundDeep flex items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => (e.currentTarget.style.opacity = 0)}
        />
        {product.badge && (
          <span className="absolute top-0 left-0 bg-heat text-ink text-[0.66rem] px-3 py-1 font-bold uppercase tracking-wider font-mono">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="font-display text-[1.3rem] text-bone mb-1">{product.name}</div>
        <div className="text-sm text-stone mb-4 leading-relaxed line-clamp-2">{product.description}</div>
        <div className="flex items-center justify-between">
          <div className="text-base font-semibold text-heat font-mono">
            {product.old_price && (
              <del className="text-xs text-stone mr-2 font-normal">{fmtPrice(product.old_price)}</del>
            )}
            {fmtPrice(product.price)}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(product);
            }}
            className="bg-transparent text-bone border border-lineLight px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:border-heat hover:text-heat transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>
    </div>
  );
}
