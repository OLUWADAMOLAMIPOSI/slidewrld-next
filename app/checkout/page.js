'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from '../../components/Nav';
import { useCart } from '../../components/CartContext';
import { useToast } from '../../components/Toast';
import { fmtPrice } from '../../lib/fmtPrice';

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const router = useRouter();
  const showToast = useToast();
  const [settings, setSettings] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: ''
  });

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => setSettings(data.settings || {}))
      .catch(() => setSettings({}));
  }, []);

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!cart.length) {
      showToast('Your bag is empty.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone,
          address: `${form.address}, ${form.city}`,
          items: cart,
          total,
          hasProof: false
        })
      });

      if (!res.ok) throw new Error('Order failed');

      clearCart();
      router.push(`/checkout/success?name=${encodeURIComponent(form.firstName)}`);
    } catch (e) {
      showToast('Could not place order. Check your connection and try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Nav onCartClick={() => {}} />

      <div className="max-w-[960px] mx-auto px-6 pt-32 pb-16 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        <div className="bg-panel border border-lineLight p-9">
          <h2 className="text-[1.7rem] text-bone mb-6 font-display">Shipping Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">First Name</label>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Last Name</label>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Phone</label>
              <input
                required
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Address</label>
              <input
                required
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">City</label>
              <input
                required
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>

            <div className="bg-panelLight p-5 mb-6 border border-lineLight border-l-[3px] border-l-heat">
              <h4 className="text-bone text-sm mb-3 font-semibold">Bank Transfer Details</h4>
              <div className="flex justify-between text-sm py-1 text-boneDim">
                <span>Bank</span>
                <strong className="text-bone font-mono">{settings.bank_name || 'Not configured — contact admin'}</strong>
              </div>
              <div className="flex justify-between text-sm py-1 text-boneDim">
                <span>Account Name</span>
                <strong className="text-bone font-mono">{settings.acc_name || 'Not configured'}</strong>
              </div>
              <div className="flex justify-between text-sm py-1 text-boneDim">
                <span>Account Number</span>
                <strong className="text-bone font-mono">{settings.acc_num || 'Not configured'}</strong>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-heat text-ink py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors disabled:opacity-50"
            >
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="bg-panel border border-lineLight p-9 h-fit">
          <h3 className="text-xl text-bone mb-4 font-display">Order Summary</h3>
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm py-2 text-boneDim border-b border-line">
              <span>{item.name} x{item.qty}</span>
              <span>{fmtPrice(item.price * item.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between font-semibold text-base text-bone mt-3 pt-3 border-t border-line font-mono">
            <span>Total</span>
            <span>{fmtPrice(total)}</span>
          </div>
        </div>
      </div>
    </>
  );
}
