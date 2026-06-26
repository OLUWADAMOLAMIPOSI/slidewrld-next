'use client';

import { useEffect, useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { fmtPrice } from '../lib/fmtPrice';

const CATEGORY_PILLS = ['All Slides', 'Classic', 'Strapped', 'Woven', 'Limited Run'];

const TESTIMONIALS = [
  {
    quote: 'Copped the Lagos Strap and the comfort is unreal. Wore it for a full day at the market, no blisters, nothing. Already eyeing the next colourway.',
    name: 'Chidi O.',
    location: 'Lagos'
  },
  {
    quote: 'Delivery was fast and the packaging alone told me this brand takes itself seriously. The build quality matches the price, maybe even beats it.',
    name: 'David M.',
    location: 'Abuja'
  },
  {
    quote: 'I have bought three pairs now. SlideWrld understood the brief, comfortable, looks expensive, does not fall apart after a month like the others.',
    name: 'Tunde E.',
    location: 'Port Harcourt'
  },
  {
    quote: 'Ordered the Vault Limited the same week it dropped and I am glad I moved fast, my guy tried to get the same pair two days later and it was gone.',
    name: 'Bayo A.',
    location: 'Ibadan'
  }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [activePill, setActivePill] = useState('All Slides');
  const [subEmail, setSubEmail] = useState('');
  const [subSubmitting, setSubSubmitting] = useState(false);
  const [subMessage, setSubMessage] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]));
  }, []);

  const featured = products[0];
  const freshOnRack = products.slice(0, 4);

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!subEmail.trim()) return;

    setSubSubmitting(true);
    setSubMessage('');
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: subEmail.trim() })
      });
      if (res.ok) {
        setSubMessage('You are on the list.');
        setSubEmail('');
      } else {
        setSubMessage('Could not subscribe. Try again.');
      }
    } catch (err) {
      setSubMessage('Could not subscribe. Check your connection.');
    } finally {
      setSubSubmitting(false);
    }
  }

  return (
    <>
      <Nav onCartClick={() => setCartOpen(true)} />

      <section className="relative px-6 md:px-8 pt-16 pb-14 max-w-[1240px] mx-auto overflow-hidden">
        <div className="hero-wordmark absolute top-1/2 right-0 -translate-y-1/2 font-display text-[clamp(5rem,22vw,16rem)] leading-none text-transparent whitespace-nowrap z-0 pointer-events-none select-none">
          WRLD
        </div>

        <div className="relative z-10 max-w-[640px]">
          <span className="inline-flex items-center gap-3 text-[0.74rem] tracking-widest uppercase text-heat font-semibold mb-7 font-mono animate-hero-rise">
            <span className="w-[22px] h-[2px] bg-heat" />
            Made For The Streets
          </span>
          <h1 className="text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.95] text-bone mb-6 animate-hero-rise font-display">
            BUILT ON<br />PRESSURE.
          </h1>
          <p className="text-base text-boneDim leading-relaxed mb-9 max-w-[460px] animate-hero-rise">
            SlideWrld designs slides for men who do not sit still. Premium materials, clean silhouettes, and details that hold up after the third wash. Nigerian made. Worldwide energy.
          </p>
          <div className="flex gap-4 flex-wrap mb-12 animate-hero-rise">
            <a
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 bg-heat text-ink text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
            >
              Shop The Drop
            </a>
            <a
              href="#featured"
              className="inline-flex items-center gap-2 px-7 py-3 bg-transparent text-bone border border-lineLight text-sm font-semibold uppercase tracking-wider hover:border-heat hover:text-heat transition-colors"
            >
              See Featured
            </a>
          </div>

          <div className="flex flex-wrap gap-0 border-t border-line pt-6 animate-hero-rise">
            <div className="pr-9 mr-9 border-r border-line">
              <strong className="block font-display text-[1.8rem] text-heat">10K+</strong>
              <span className="text-[0.72rem] text-stone uppercase tracking-wide font-mono">Pairs Moved</span>
            </div>
            <div className="pr-9 mr-9 border-r border-line">
              <strong className="block font-display text-[1.8rem] text-heat">NG</strong>
              <span className="text-[0.72rem] text-stone uppercase tracking-wide font-mono">Made Locally</span>
            </div>
            <div>
              <strong className="block font-display text-[1.8rem] text-heat">48HR</strong>
              <span className="text-[0.72rem] text-stone uppercase tracking-wide font-mono">Dispatch Time</span>
            </div>
          </div>
        </div>
      </section>

      <div className="tread-rule" />

      <div className="flex gap-3 flex-wrap px-6 md:px-8 py-8 max-w-[1240px] mx-auto">
        {CATEGORY_PILLS.map((pill) => (
          <a
            key={pill}
            href="/shop"
            onMouseEnter={() => setActivePill(pill)}
            className={`border px-5 py-2 text-xs uppercase tracking-wider font-medium transition-colors ${
              activePill === pill
                ? 'border-heat text-heat bg-groundDeep'
                : 'border-lineLight text-boneDim bg-panel hover:border-heat hover:text-heat'
            }`}
          >
            {pill}
          </a>
        ))}
      </div>

      {featured && (
        <section className="px-6 md:px-8 py-20">
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="h-[480px] bg-groundDeep border border-lineLight overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featured.img} alt={featured.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[0.74rem] font-semibold tracking-widest uppercase text-heat mb-3 block font-mono">
                — Featured Drop
              </span>
              <h2 className="text-[2.2rem] sm:text-[2.8rem] text-bone leading-tight mb-5 font-display">
                {featured.name.toUpperCase()}
              </h2>
              <p className="text-boneDim leading-relaxed mb-7 max-w-[480px]">
                {featured.description || 'Built for comfort and made to last. Once this batch is gone, it does not come back.'}
              </p>
              <ul className="mb-9 space-y-3">
                {['Molded footbed with arch support', 'Reinforced strap stitching', 'Non-slip rubber base', 'Available while stock lasts'].map((feature) => (
                  <li key={feature} className="flex items-baseline gap-3 text-sm text-boneDim">
                    <span className="w-[10px] h-[3px] bg-heat flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="/shop"
                className="inline-flex items-center px-7 py-3 bg-heat text-ink text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
              >
                Shop The Drop
              </a>
            </div>
          </div>
        </section>
      )}

      <section id="featured" className="px-6 md:px-8 py-24 bg-panel border-t border-b border-line">
        <div className="max-w-[1240px] mx-auto">
          <div className="mb-5 flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <span className="text-[0.74rem] font-semibold tracking-widest uppercase text-heat mb-2 block font-mono">
                New In
              </span>
              <h2 className="text-[2.6rem] text-bone font-display">Fresh On The Rack</h2>
            </div>
            <p className="text-sm text-stone max-w-[280px] text-right">
              Every pair is checked by hand before it ships. No shortcuts on quality control.
            </p>
          </div>
          <div className="tread-rule-thin mb-12" />

          {freshOnRack.length === 0 ? (
            <p className="text-center text-stone py-16">No slides available yet. Check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {freshOnRack.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={setModalProduct} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <a
              href="/shop"
              className="inline-flex items-center px-7 py-3 bg-transparent text-bone border border-lineLight text-sm font-semibold uppercase tracking-wider hover:border-heat hover:text-heat transition-colors"
            >
              View Full Catalogue
            </a>
          </div>
        </div>
      </section>

      <section id="newsletter" className="px-6 md:px-8 py-24">
        <div className="max-w-[620px] mx-auto">
          <span className="text-[0.74rem] font-semibold tracking-widest uppercase text-heat mb-3 block font-mono">
            Stay Posted
          </span>
          <h2 className="text-[2.3rem] text-bone mb-4 font-display">Get Notified Before Everyone Else</h2>
          <p className="text-stone mb-8 max-w-[460px]">
            Drops sell out fast. Join the list and you will know before it hits the shop page.
          </p>
          <form onSubmit={handleSubscribe} className="flex border border-lineLight max-w-[480px]">
            <input
              type="email"
              required
              value={subEmail}
              onChange={(e) => setSubEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-4 bg-panel text-bone text-sm placeholder:text-stone focus:outline-none focus:bg-panelLight"
            />
            <button
              type="submit"
              disabled={subSubmitting}
              className="bg-heat text-ink px-7 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors disabled:opacity-50"
            >
              {subSubmitting ? 'Joining...' : 'Join List'}
            </button>
          </form>
          {subMessage && <p className="text-sm text-stone mt-3">{subMessage}</p>}
        </div>
      </section>

      <section className="px-6 md:px-8 py-24 border-t border-line">
        <div className="max-w-[1240px] mx-auto">
          <span className="text-[0.74rem] font-semibold tracking-widest uppercase text-heat mb-2 block font-mono">
            From The Customers
          </span>
          <h2 className="text-[2.4rem] text-bone mb-12 font-display">What They&apos;re Saying</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-ground p-8">
                <div className="font-display text-[2.4rem] text-heatDim leading-none mb-2">&rdquo;</div>
                <p className="text-boneDim leading-relaxed mb-6 text-sm">{t.quote}</p>
                <div className="flex items-center gap-3 border-t border-line pt-4">
                  <div className="w-[34px] h-[34px] border border-heatDim flex items-center justify-center font-semibold text-xs text-heat font-display">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-bone">{t.name}</div>
                    <div className="text-xs text-stone font-mono">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
    </>
  );
}
