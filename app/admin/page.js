'use client';

import { useEffect, useState } from 'react';
import { fmtPrice } from '../../lib/fmtPrice';
import { useToast } from '../../components/Toast';

const ADMIN_PASSWORD = 'PeaceA29';

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [tab, setTab] = useState('dashboard');

  useEffect(() => {
    const saved = sessionStorage.getItem('sw_admin_authed');
    if (saved === 'true') setAuthed(true);
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    if (pwd === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem('sw_admin_authed', 'true');
      setPwdError('');
    } else {
      setPwdError('Incorrect password.');
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ground px-6">
        <div className="bg-panel p-12 max-w-[420px] w-full border border-lineLight">
          <div className="font-display text-[1.5rem] text-bone mb-1">
            SLIDE<span className="text-heat">WRLD</span>
          </div>
          <h2 className="text-[1.5rem] text-bone mb-2 font-display">Admin Login</h2>
          <p className="text-sm text-stone mb-8">Enter the admin password to continue.</p>

          {pwdError && (
            <div className="bg-danger/10 text-danger border border-danger px-4 py-3 text-sm mb-5">
              {pwdError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm mb-5 focus:outline-none focus:border-heat"
            />
            <button
              type="submit"
              className="w-full bg-heat text-ink py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard tab={tab} setTab={setTab} onLogout={() => {
    sessionStorage.removeItem('sw_admin_authed');
    setAuthed(false);
  }} />;
}

const ADMIN_TABS = [
  { name: 'dashboard', code: 'DB', label: 'Dashboard' },
  { name: 'orders', code: 'OR', label: 'Orders' },
  { name: 'products', code: 'PR', label: 'Products' },
  { name: 'newsletter', code: 'NL', label: 'Newsletter' },
  { name: 'settings', code: 'ST', label: 'Settings' }
];

function AdminDashboard({ tab, setTab, onLogout }) {
  const activeTab = ADMIN_TABS.find((t) => t.name === tab) || ADMIN_TABS[0];

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 bg-panel py-8 flex-shrink-0 fixed top-0 bottom-0 left-0 flex flex-col border-r border-line">
        <div className="px-6 pb-6 border-b border-line mb-4">
          <p className="font-display text-[1.3rem] text-bone">SlideWrld</p>
          <small className="text-[0.7rem] text-stone uppercase tracking-wide font-mono">Admin Panel</small>
        </div>

        {ADMIN_TABS.map(({ name, code, label }) => (
          <button
            key={name}
            onClick={() => setTab(name)}
            className={`flex items-center gap-3 px-6 py-3 text-sm tracking-wide transition-all text-left border-l-2 ${
              tab === name
                ? 'bg-panelLight text-heat border-l-heat'
                : 'text-stone border-l-transparent hover:bg-panelLight hover:text-heat'
            }`}
          >
            <span className="font-mono text-xs w-5">{code}</span>
            {label}
          </button>
        ))}

        <div className="mt-auto border-t border-line pt-2 px-6">
          <button onClick={onLogout} className="flex items-center gap-3 text-stone hover:text-danger text-sm py-3">
            <span className="font-mono text-xs w-5">X</span>
            Log Out
          </button>
        </div>
      </aside>

      <main className="ml-60 flex-1 p-10 bg-ground min-h-screen">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[1.9rem] text-bone font-display">{activeTab.label.toUpperCase()}</h1>
          <span className="border border-lineLight px-4 py-2 text-xs uppercase tracking-wider text-bone font-mono">
            SlideWrld Admin
          </span>
        </div>

        {tab === 'dashboard' && <DashboardTab />}
        {tab === 'orders' && <OrdersTab />}
        {tab === 'products' && <ProductsTab />}
        {tab === 'newsletter' && <NewsletterTab />}
        {tab === 'settings' && <SettingsTab />}
      </main>
    </div>
  );
}

function DashboardTab() {
  const [stats, setStats] = useState({ orders: 0, revenue: 0, products: 0, subs: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/orders').then((r) => r.json()),
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/subscribers').then((r) => r.json())
    ]).then(([ordersData, productsData, subsData]) => {
      const orders = ordersData.orders || [];
      const revenue = orders.filter((o) => o.status === 'confirmed').reduce((s, o) => s + o.total, 0);
      setStats({
        orders: orders.length,
        revenue,
        products: (productsData.products || []).length,
        subs: (subsData.subscribers || []).length
      });
      setRecentOrders(orders.slice(0, 6));
    });
  }, []);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line mb-10">
        <StatCard label="Orders" value={stats.orders} />
        <StatCard label="Revenue" value={fmtPrice(stats.revenue)} />
        <StatCard label="Products" value={stats.products} />
        <StatCard label="Subscribers" value={stats.subs} />
      </div>

      <div className="bg-panel p-7 border border-line">
        <h3 className="text-xl text-bone mb-5 font-display">Recent Orders</h3>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">Customer</th>
              <th className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">Items</th>
              <th className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">Total</th>
              <th className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.length === 0 ? (
              <tr><td colSpan={4} className="text-center text-stone py-8">No orders yet.</td></tr>
            ) : (
              recentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="px-4 py-3 border-b border-line text-boneDim">{o.name}</td>
                  <td className="px-4 py-3 border-b border-line text-boneDim">{o.items.length} item(s)</td>
                  <td className="px-4 py-3 border-b border-line text-boneDim">{fmtPrice(o.total)}</td>
                  <td className="px-4 py-3 border-b border-line">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-panel p-6">
      <div className="text-xs text-stone mb-2 uppercase tracking-wide">{label}</div>
      <div className="text-3xl text-bone font-display">{value}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colorMap = {
    pending: 'text-dust border-dust',
    confirmed: 'text-success border-success',
    shipped: 'text-[#5C8FB0] border-[#5C8FB0]'
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide border font-mono ${colorMap[status] || colorMap.pending}`}>
      {status}
    </span>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const showToast = useToast();

  function loadOrders() {
    fetch('/api/orders')
      .then((r) => r.json())
      .then((data) => setOrders(data.orders || []));
  }

  useEffect(loadOrders, []);

  async function updateStatus(id, status) {
    const ok = window.confirm(`Mark this order as ${status}? The customer will be notified.`);
    if (!ok) return;
    const res = await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      showToast(`Order marked as ${status}.`, 'success');
      loadOrders();
    } else {
      showToast('Could not update order. Try again.', 'error');
    }
  }

  async function deleteOrder(id) {
    const ok = window.confirm('Delete this order? This cannot be undone.');
    if (!ok) return;
    const res = await fetch(`/api/orders/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Order deleted.');
      loadOrders();
    } else {
      showToast('Could not delete order. Try again.', 'error');
    }
  }

  return (
    <div className="bg-panel p-7 border border-line overflow-x-auto">
      <table className="w-full text-sm border-collapse min-w-[800px]">
        <thead>
          <tr>
            {['ID', 'Customer', 'Email', 'Items', 'Total', 'Status', 'Action', ''].map((h) => (
              <th key={h} className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr><td colSpan={8} className="text-center text-stone py-8">No orders yet.</td></tr>
          ) : (
            orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 border-b border-line text-boneDim"><small>{o.id}</small></td>
                <td className="px-4 py-3 border-b border-line text-boneDim"><strong className="text-bone">{o.name}</strong><br /><small>{o.phone}</small></td>
                <td className="px-4 py-3 border-b border-line text-boneDim"><small>{o.email}</small></td>
                <td className="px-4 py-3 border-b border-line text-boneDim text-xs max-w-[180px]">{o.items.map((i) => i.name).join(', ')}</td>
                <td className="px-4 py-3 border-b border-line text-boneDim">{fmtPrice(o.total)}</td>
                <td className="px-4 py-3 border-b border-line"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3 border-b border-line">
                  {o.status === 'pending' && (
                    <button onClick={() => updateStatus(o.id, 'confirmed')} className="text-heat hover:underline text-xs font-semibold uppercase">Confirm Payment</button>
                  )}
                  {o.status === 'confirmed' && (
                    <button onClick={() => updateStatus(o.id, 'shipped')} className="text-heat hover:underline text-xs font-semibold uppercase">Mark Shipped</button>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-line">
                  <button onClick={() => deleteOrder(o.id)} className="text-danger hover:underline text-xs font-semibold uppercase">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const PRODUCT_CATEGORIES = ['Classic', 'Strapped', 'Woven', 'Limited Run'];

function ProductsTab() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', cat: 'Classic', price: '', oldPrice: '', description: '', img: '' });
  const [uploading, setUploading] = useState(false);
  const showToast = useToast();

  function loadProducts() {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []));
  }

  useEffect(loadProducts, []);

  function resetForm() {
    setForm({ name: '', cat: 'Classic', price: '', oldPrice: '', description: '', img: '' });
    setEditing(null);
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || 'Could not upload image.', 'error');
        return;
      }

      setForm((f) => ({ ...f, img: data.url }));
      showToast('Image uploaded.', 'success');
    } catch (err) {
      showToast('Could not upload image. Check your connection.', 'error');
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name || !form.price) {
      showToast('Please fill in at least the name and price.', 'error');
      return;
    }

    const payload = {
      name: form.name,
      cat: form.cat,
      price: parseInt(form.price, 10),
      oldPrice: form.oldPrice ? parseInt(form.oldPrice, 10) : null,
      description: form.description,
      img: form.img || placeholderImg(form.name)
    };

    const url = editing ? `/api/products/${editing}` : '/api/products';
    const method = editing ? 'PATCH' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      showToast(editing ? 'Product updated.' : 'Product added.', 'success');
      resetForm();
      loadProducts();
    } else {
      showToast('Could not save product. Try again.', 'error');
    }
  }

  function startEdit(p) {
    setEditing(p.id);
    setForm({
      name: p.name,
      cat: p.cat,
      price: p.price,
      oldPrice: p.old_price || '',
      description: p.description,
      img: p.img
    });
  }

  async function deleteProduct(id) {
    const ok = window.confirm('Delete this product? It will be removed from the shop immediately.');
    if (!ok) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Product deleted.', 'success');
      loadProducts();
    } else {
      showToast('Could not delete product. Try again.', 'error');
    }
  }

  return (
    <>
      <div className="bg-panel p-7 border border-line mb-6">
        <h3 className="text-xl text-bone mb-6 font-display">{editing ? 'Edit Product' : 'Add New Product'}</h3>
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Product Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Category</label>
              <select
                value={form.cat}
                onChange={(e) => setForm((f) => ({ ...f, cat: e.target.value }))}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Price (NGN)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Original / Slash Price (NGN) — Optional</label>
              <input
                type="number"
                value={form.oldPrice}
                onChange={(e) => setForm((f) => ({ ...f, oldPrice: e.target.value }))}
                className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat h-24"
            />
          </div>

          <div className="mb-6">
            <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Product Image — Upload From Your Device</label>
            <label className="flex flex-col items-center justify-center gap-3 border border-dashed border-lineLight bg-groundDeep px-6 py-10 cursor-pointer hover:border-heat transition-colors">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="hidden"
              />
              {form.img ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={form.img} alt="Preview" className="h-24 object-contain mb-2" />
              ) : null}
              <span className="text-sm text-bone font-semibold">
                {uploading ? 'Uploading...' : 'Click to upload image'}
                <span className="text-stone font-normal"> — JPG, PNG, WEBP</span>
              </span>
            </label>
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={uploading} className="bg-heat text-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors disabled:opacity-50">
              {editing ? 'Save Changes' : 'Add Product'}
            </button>
            {editing && (
              <button type="button" onClick={resetForm} className="border border-lineLight text-bone px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:border-heat hover:text-heat transition-colors">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-panel p-7 border border-line overflow-x-auto">
        <h3 className="text-xl text-bone mb-5 font-display">Manage Products</h3>
        <table className="w-full text-sm border-collapse min-w-[600px]">
          <thead>
            <tr>
              {['Image', 'Name', 'Category', 'Price', 'Actions'].map((h) => (
                <th key={h} className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan={5} className="text-center text-stone py-8">No products yet.</td></tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 border-b border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.name} className="w-12 h-12 object-cover bg-groundDeep border border-lineLight" onError={(e) => (e.currentTarget.style.opacity = 0)} />
                  </td>
                  <td className="px-4 py-3 border-b border-line text-bone font-semibold">{p.name}</td>
                  <td className="px-4 py-3 border-b border-line">
                    <span className="bg-panelLight text-heat text-xs px-2.5 py-0.5 font-semibold uppercase border border-lineLight">{p.cat}</span>
                  </td>
                  <td className="px-4 py-3 border-b border-line text-boneDim">{fmtPrice(p.price)}</td>
                  <td className="px-4 py-3 border-b border-line">
                    <button onClick={() => startEdit(p)} className="text-heat hover:underline text-xs font-semibold uppercase mr-3">Edit</button>
                    <button onClick={() => deleteProduct(p.id)} className="text-danger hover:underline text-xs font-semibold uppercase">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function NewsletterTab() {
  const [subs, setSubs] = useState([]);
  const showToast = useToast();

  function loadSubs() {
    fetch('/api/subscribers')
      .then((r) => r.json())
      .then((data) => setSubs(data.subscribers || []));
  }

  useEffect(loadSubs, []);

  async function removeSub(email) {
    const res = await fetch(`/api/subscribers?email=${encodeURIComponent(email)}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Subscriber removed.');
      loadSubs();
    } else {
      showToast('Could not remove subscriber. Try again.', 'error');
    }
  }

  return (
    <div className="bg-panel p-7 border border-line">
      <h3 className="text-xl text-bone mb-5 font-display">Subscribers ({subs.length})</h3>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            {['#', 'Email', 'Date', ''].map((h) => (
              <th key={h} className="text-left px-4 py-3 bg-panelLight text-boneDim text-xs uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {subs.length === 0 ? (
            <tr><td colSpan={4} className="text-center text-stone py-8">No subscribers yet.</td></tr>
          ) : (
            subs.map((s, i) => (
              <tr key={s.id}>
                <td className="px-4 py-3 border-b border-line text-boneDim">{i + 1}</td>
                <td className="px-4 py-3 border-b border-line text-boneDim">{s.email}</td>
                <td className="px-4 py-3 border-b border-line text-boneDim">{new Date(s.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 border-b border-line">
                  <button onClick={() => removeSub(s.email)} className="text-danger hover:underline text-xs font-semibold uppercase">Remove</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SettingsTab() {
  const [settings, setSettings] = useState({});
  const showToast = useToast();

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((data) => setSettings(data.settings || {}));
  }, []);

  async function saveBankDetails(e) {
    e.preventDefault();
    const res = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bankName: settings.bank_name,
        accName: settings.acc_name,
        accNum: settings.acc_num
      })
    });
    if (res.ok) {
      showToast('Bank details saved.', 'success');
    } else {
      showToast('Could not save bank details. Try again.', 'error');
    }
  }

  return (
    <div className="bg-panel p-7 border border-line max-w-[560px]">
      <h3 className="text-xl text-bone mb-5 font-display">Bank Details</h3>
      <form onSubmit={saveBankDetails} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Bank Name</label>
          <input
            value={settings.bank_name || ''}
            onChange={(e) => setSettings((s) => ({ ...s, bank_name: e.target.value }))}
            className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Account Name</label>
          <input
            value={settings.acc_name || ''}
            onChange={(e) => setSettings((s) => ({ ...s, acc_name: e.target.value }))}
            className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-boneDim mb-2 uppercase tracking-wide">Account Number</label>
          <input
            value={settings.acc_num || ''}
            onChange={(e) => setSettings((s) => ({ ...s, acc_num: e.target.value }))}
            className="w-full px-4 py-3 border border-lineLight bg-groundDeep text-bone text-sm focus:outline-none focus:border-heat"
          />
        </div>
        <button type="submit" className="bg-heat text-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-heatDim transition-colors">
          Save Bank Details
        </button>
      </form>
    </div>
  );
}

function placeholderImg(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 400">
    <rect width="500" height="400" fill="#1F1F1F"/>
    <ellipse cx="250" cy="210" rx="160" ry="125" fill="#161616"/>
    <text x="250" y="365" text-anchor="middle" font-family="Arial" font-size="13" letter-spacing="2" fill="#787878">${label.toUpperCase()}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
