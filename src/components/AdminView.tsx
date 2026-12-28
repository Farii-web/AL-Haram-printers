import React, { useMemo, useState } from 'react';
import {
  Lock,
  MessageCircle,
  Search,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatPKR,
  MACHINES,
  ORDER_STATUS_STEPS,
  PAYMENT_METHOD_LABELS,
  SHOP_INFO,
} from '../data/catalog';
import { OrderStatus, PaymentStatus } from '../types/store';

type AdminTab = 'orders' | 'pricing' | 'reviews';

export const AdminView: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    updateOrderPayment,
    updateOrderMachine,
    deleteOrder,
    products,
    updateProductPrice,
    toggleProductAvailability,
    reviews,
    deleteReview,
  } = useStore();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState<AdminTab>('orders');
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.includes(q)
      );
    });
  }, [orders, orderSearch, statusFilter]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeCount = orders.filter((o) => o.status !== 'delivered').length;
  const paidCount = orders.filter((o) => o.paymentStatus === 'paid').length;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === SHOP_INFO.adminPin) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError(`Incorrect PIN. Demo shop owner PIN is ${SHOP_INFO.adminPin}.`);
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <form
          onSubmit={handleUnlock}
          className="bg-white border border-slate-200 rounded-2xl p-8 space-y-5 text-center"
        >
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-950">Admin Panel</h1>
            <p className="text-sm text-slate-500">
              Manage print orders, verify payments, update rates, and moderate reviews.
            </p>
          </div>
          <div className="space-y-2 text-left">
            <label className="text-xs font-medium text-slate-600 block">
              Shop Owner PIN (Demo: <span className="font-mono font-bold text-slate-900">{SHOP_INFO.adminPin}</span>)
            </label>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter 4-digit PIN"
              className="w-full px-4 py-3 text-center text-lg tracking-widest font-mono rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
            />
          </div>
          {pinError && <p className="text-xs text-rose-600 font-medium">{pinError}</p>}
          <div className="space-y-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
            >
              Unlock Dashboard
            </button>
            <button
              type="button"
              onClick={() => setUnlocked(true)}
              className="w-full py-2 text-xs font-semibold text-sky-700 hover:underline"
            >
              Quick Open Demo Dashboard
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-sky-700">Shop Operations Console</p>
          <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
            Al-Haram Printers Admin
          </h1>
        </div>

        <button
          onClick={() => setUnlocked(false)}
          className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 self-start sm:self-auto"
        >
          Lock Panel
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: String(orders.length) },
          { label: 'Order Value (PKR)', value: formatPKR(totalRevenue) },
          { label: 'Active in Press', value: String(activeCount) },
          { label: 'Verified Paid', value: `${paidCount} / ${orders.length}` },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500">{kpi.label}</p>
            <p className="text-2xl font-extrabold text-slate-950 tabular-nums mt-1">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        {(
          [
            { id: 'orders', label: `Orders (${orders.length})` },
            { id: 'pricing', label: `Rates & Menu (${products.length})` },
            { id: 'reviews', label: `Reviews (${reviews.length})` },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === item.id
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order ID, name, or phone..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 focus:outline-none"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | OrderStatus)}
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              {ORDER_STATUS_STEPS.map((st) => (
                <option key={st.key} value={st.key}>
                  {st.label}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[920px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Order</th>
                  <th className="py-3.5 px-4 font-semibold">Customer</th>
                  <th className="py-3.5 px-4 font-semibold">Items &amp; Machine</th>
                  <th className="py-3.5 px-4 font-semibold">Total</th>
                  <th className="py-3.5 px-4 font-semibold">Payment</th>
                  <th className="py-3.5 px-4 font-semibold">Production Stage</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/60 align-top">
                    <td className="py-4 px-4">
                      <span className="font-mono font-bold text-slate-950">{order.id}</span>
                      <p className="text-xs text-slate-500 mt-0.5 capitalize">{order.deliveryType}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-slate-900">{order.customerName}</p>
                      <p className="text-xs text-slate-500 tabular-nums">{order.phone}</p>
                      <p className="text-xs text-slate-400 mt-0.5 max-w-[180px] truncate">{order.address}</p>
                    </td>
                    <td className="py-4 px-4 space-y-2">
                      <p className="text-xs font-medium text-slate-900">
                        {order.items.map((i) => `${i.productName} (×${i.quantity})`).join(', ')}
                      </p>
                      <select
                        value={order.assignedMachine}
                        onChange={(e) => updateOrderMachine(order.id, e.target.value)}
                        className="text-xs px-2 py-1 rounded border border-slate-200 bg-white max-w-[200px]"
                      >
                        {MACHINES.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4 font-bold text-slate-950 tabular-nums whitespace-nowrap">
                      {formatPKR(order.total)}
                    </td>
                    <td className="py-4 px-4 space-y-1.5">
                      <p className="text-xs font-medium text-slate-700">
                        {PAYMENT_METHOD_LABELS[order.paymentMethod].label}
                      </p>
                      {order.transactionRef && (
                        <p className="text-[11px] font-mono text-slate-500">{order.transactionRef}</p>
                      )}
                      <select
                        value={order.paymentStatus}
                        onChange={(e) =>
                          updateOrderPayment(order.id, e.target.value as PaymentStatus)
                        }
                        className="text-xs px-2 py-1 rounded border border-slate-200 bg-white"
                      >
                        <option value="paid">Paid</option>
                        <option value="pending_verification">Pending Check</option>
                        <option value="cod">Cash on Delivery</option>
                      </select>
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-sky-300 bg-sky-50 text-sky-900"
                      >
                        {ORDER_STATUS_STEPS.map((st) => (
                          <option key={st.key} value={st.key}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap space-x-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Assalam-o-Alaikum ${order.customerName}! Update on your Al-Haram Printers Order *${order.id}*: Status is now *${ORDER_STATUS_STEPS.find((s) => s.key === order.status)?.label ?? order.status}*.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message ${order.customerName} on WhatsApp`}
                        className="inline-flex p-2 rounded-lg text-emerald-700 hover:bg-emerald-50"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        aria-label={`Delete order ${order.id}`}
                        className="inline-flex p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                      No matching orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'pricing' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[680px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Service</th>
                <th className="py-3.5 px-4 font-semibold">Unit</th>
                <th className="py-3.5 px-4 font-semibold">Base Price (PKR)</th>
                <th className="py-3.5 px-4 font-semibold">Availability</th>
                <th className="py-3.5 px-4 font-semibold text-right">Save</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => {
                const draft = priceDrafts[p.id] ?? String(p.basePrice);
                return (
                  <tr key={p.id}>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900">{p.name}</p>
                      <p className="font-urdu text-sm text-pink-700 leading-none">{p.urduName}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">{p.unitLabel}</td>
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        min={1}
                        value={draft}
                        onChange={(e) =>
                          setPriceDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                        className="w-28 px-2.5 py-1.5 rounded-md border border-slate-300 text-sm tabular-nums"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleProductAvailability(p.id)}
                        className={`text-xs font-semibold px-3 py-1 rounded-md border ${
                          p.available
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-100 text-slate-500'
                        }`}
                      >
                        {p.available ? 'Active' : 'Paused'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => updateProductPrice(p.id, Number(draft))}
                        className="px-3.5 py-1.5 rounded-md bg-slate-900 hover:bg-sky-700 text-white text-xs font-semibold transition-colors"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="space-y-3">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-950">
                  {rev.customerName} · {rev.rating}/5 ★
                </p>
                <p className="text-xs text-slate-500">
                  {rev.businessName} · {rev.serviceOrdered} · {rev.date}
                </p>
                <p className="text-sm text-slate-700 pt-1">{rev.comment}</p>
              </div>
              <button
                onClick={() => deleteReview(rev.id)}
                aria-label="Delete review"
                className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
