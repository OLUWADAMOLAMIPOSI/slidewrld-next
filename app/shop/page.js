'use client';

import { useEffect, useState } from 'react';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import CartSidebar from '../../components/CartSidebar';
import ProductCard from '../../components/ProductCard';
import ProductModal from '../../components/ProductModal';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]));
  }, []);

  const categories = ['all', ...new Set(products.map((p) => p.cat))];
  const filtered = filter === 'all' ? products : products.filter((p) => p.cat === filter);

  function pillLabel(cat) {
    return cat === 'all' ? 'All Slides' : cat;
  }

  return (
    <>
      <Nav onCartClick={() => setCartOpen(true)} />

      <section className="px-6 md:px-8 pt-32 pb-10 max-w-[1240px] mx-auto">
        <span className="text-[0.74rem] font-semibold tracking-widest uppercase text-heat mb-2 block font-mono">
          Shop
        </span>
        <h1 className="text-[2.6rem] text-bone font-display mb-6">All Slides</h1>

        <div className="flex gap-3 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`border px-5 py-2 text-xs uppercase tracking-wider font-medium transition-colors ${
                filter === cat
                  ? 'border-heat text-heat bg-groundDeep'
                  : 'border-lineLight text-boneDim bg-panel hover:border-heat hover:text-heat'
              }`}
            >
              {pillLabel(cat)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-stone py-16">No slides in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={setModalProduct} />
            ))}
          </div>
        )}
      </section>

      <Footer />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
    </>
  );
}
