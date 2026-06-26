'use client';

import { useRouter } from 'next/navigation';
import { useCart } from './CartContext';
import { fmtPrice } from '../lib/fmtPrice';
import { useToast } from './Toast';

export default function CartSidebar({ open, onClose }) {
  const { cart, removeFromCart, total } = useCart();
  const router = useRouter();
  const showToast = useToast();

  function handleCheckout() {
    if (!cart.length) {
      showToast('Add something to your bag first');
      return;
    }
    onClose();
    router.push('/checkout');
  }

  return (
    <div
      className={`fixed right-0 top-0 bottom-0 w-full sm:w-[400px] bg-panel z-[1800] shadow-2xl transition-transform duration-300 flex flex-col border-l border-lineLight ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="px-8 py-6 border-b border-line flex justify-between items-center">
        <h3 className="text-[1.4rem] text-bone font-display">Your Bag</h3>
        <button onClick={onClose} className="text-boneDim hover:text-heat text-xl" aria-label="Close cart">
          &times;
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        {!cart.length ? (
          <div className="text-center py-12 text-stone">
            <p className="text-sm leading-relaxed">
              Your bag is empty.
              <br />
              Go pick something out.
            </p>
          </div>
        ) : (
          cart.map((item, idx) => (
            <div key={idx} className="flex gap-4 py-4 border-b border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt={item.name}
                className="w-[68px] h-[68px] object-cover bg-groundDeep border border-lineLight"
                onError={(e) => (e.currentTarget.style.opacity = 0)}
              />
              <div className="flex-1">
                <div className="font-medium text-sm text-bone mb-1">{item.name}</div>
                <div className="text-heat font-semibold text-sm font-mono">
                  {fmtPrice(item.price * item.qty)}
                </div>
                <div className="text-xs text-stone">Qty: {item.qty}</div>
              </div>
              <button
                onClick={() => removeFromCart(idx)}
                className="bg-none border-none text-stone hover:text-danger cursor-pointer text-base"
                aria-label="Remove item"
              >
                X
              </button>
            </div>
          ))
        )}
      </div>

      <div className="px-8 py-6 border-t border-line">
        <div className="flex justify-between font-semibold mb-4 text-base text-bone font-mono">
          <span>Total</span>
          <span>{fmtPrice(total)}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-heat text-ink py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
