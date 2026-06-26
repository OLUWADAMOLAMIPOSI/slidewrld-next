'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Nav from '../../../components/Nav';

function SuccessContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'there';

  return (
    <div className="max-w-[560px] mx-auto text-center px-6 pt-40">
      <div className="w-[70px] h-[70px] border border-heat flex items-center justify-center mx-auto mb-6 text-[1.7rem] text-heat">
        &#10003;
      </div>
      <h2 className="text-[2.3rem] text-bone mb-3 font-display">Thank you, {name}</h2>
      <p className="text-boneDim leading-relaxed">
        Your order has been placed. We&apos;ll review your payment and confirm shortly.
      </p>
      <a
        href="/shop"
        className="inline-block mt-8 px-7 py-3 bg-heat text-ink text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
      >
        Continue Shopping
      </a>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <>
      <Nav onCartClick={() => {}} />
      <Suspense fallback={<div className="pt-40 text-center text-stone">Loading...</div>}>
        <SuccessContent />
      </Suspense>
    </>
  );
}
