'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from './CartContext';

export default function Nav({ onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[900] bg-black/85 backdrop-blur-md border-b border-line">
        <div className="max-w-[1240px] mx-auto px-8 h-[76px] flex items-center justify-between">
          <Link href="/" className="font-display text-[1.6rem] uppercase text-bone tracking-wide">
            SLIDEWRLD
          </Link>

          <ul
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } md:flex gap-9 items-center list-none md:static md:flex-row md:bg-transparent md:p-0 md:border-0 absolute top-[76px] left-0 right-0 bg-black/97 backdrop-blur-md flex-col items-start px-8 py-6 gap-4 border-b border-line`}
          >
            <li className="w-full md:w-auto border-b border-line md:border-0 py-2 md:py-0">
              <Link href="/" className="text-boneDim hover:text-heat text-sm uppercase tracking-wider" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="w-full md:w-auto border-b border-line md:border-0 py-2 md:py-0">
              <Link href="/shop" className="text-boneDim hover:text-heat text-sm uppercase tracking-wider" onClick={() => setMenuOpen(false)}>
                Shop
              </Link>
            </li>
            <li className="w-full md:w-auto border-b border-line md:border-0 py-2 md:py-0">
              <Link href="/#featured" className="text-boneDim hover:text-heat text-sm uppercase tracking-wider" onClick={() => setMenuOpen(false)}>
                Featured
              </Link>
            </li>
            <li className="w-full md:w-auto py-2 md:py-0">
              <Link href="/#newsletter" className="text-boneDim hover:text-heat text-sm uppercase tracking-wider" onClick={() => setMenuOpen(false)}>
                Newsletter
              </Link>
            </li>
          </ul>

          <div className="flex gap-5 items-center">
            <button
              onClick={onCartClick}
              className="relative bg-none border-none cursor-pointer text-bone flex items-center gap-2 text-sm"
              aria-label="Open cart"
            >
              <span aria-hidden="true">&#128722;</span>
              <span className="bg-heat text-ink rounded-full w-[19px] h-[19px] text-[0.66rem] flex items-center justify-center font-bold font-mono">
                {count}
              </span>
            </button>

            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center px-5 py-2 bg-heat text-ink text-xs font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
            >
              Shop Now
            </Link>

            <button
              className="flex md:hidden flex-col gap-[5px] bg-none border-none cursor-pointer p-1"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-[2px] bg-bone transition-all ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-6 h-[2px] bg-bone transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-[2px] bg-bone transition-all ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      <div className="mt-[76px] border-t border-b border-line bg-groundDeep overflow-hidden whitespace-nowrap">
        <div className="marquee-track inline-flex animate-marquee-scroll">
          {[...Array(2)].map((_, i) => (
            <span
              key={i}
              className="inline-flex items-center font-mono text-[0.76rem] font-medium tracking-widest uppercase text-boneDim py-3"
            >
              BUILT ON PRESSURE / MADE IN NIGERIA / LIMITED DROPS / 10K+ PAIRS MOVED / WORLDWIDE SHIPPING /
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
