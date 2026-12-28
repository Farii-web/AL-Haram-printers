import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Printer,
  Search,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatPKR,
  ORDER_STATUS_STEPS,
  PAYMENT_METHOD_LABELS,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

export const TrackOrderView: React.FC = () => {
  const { orders, trackedOrderId, setTrackedOrderId } = useStore();
  const [searchInput, setSearchInput] = useState(trackedOrderId);

  const activeOrder = useMemo(() => {
    const clean = trackedOrderId.trim().toLowerCase();
    return orders.find(
      (o) =>
        o.id.toLowerCase() === clean ||
        o.phone.replace(/\D/g, '').includes(clean.replace(/\D/g, '') || '___')
    );
  }, [orders, trackedOrderId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setTrackedOrderId(searchInput.trim());
    }
  };

  const currentIndex = activeOrder
    ? ORDER_STATUS_STEPS.findIndex((s) => s.key === activeOrder.status)
    : -1;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-2 pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-sky-700">Live Production Status</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          Track Your Print Order
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Enter your Order ID (for example <span className="font-mono">AHP-1042</span>) or
          mobile number to see exact progress from design proofing to press finishing.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Order ID (AHP-1042) or Phone Number"
            className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-slate-300 bg-white font-mono focus:border-sky-600 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          Track Status
        </button>
      </form>

      {/* Quick switch buttons for recent orders */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 mr-1">Recent orders:</span>
        {orders.slice(0, 4).map((o) => {
          const isSelected = activeOrder?.id === o.id;
          return (
            <button
              key={o.id}
              onClick={() => {
                setTrackedOrderId(o.id);
                setSearchInput(o.id);
              }}
              className={`px-3 py-1.5 rounded-md font-mono font-medium transition-colors border ${
                isSelected
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {o.id}
            </button>
          );
        })}
      </div>

      {!activeOrder ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-2">
          <p className="text-lg font-bold text-slate-900">Order not found</p>
          <p className="text-sm text-slate-500">
            Double check your Order ID (e.g. AHP-1041, AHP-1042, AHP-1043) or message us on WhatsApp.
          </p>
        </div>
      ) : (
        <motion.div
          key={activeOrder.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-2.5 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900">{activeOrder.id}</span>
                <span aria-hidden="true">·</span>
                <span>{activeOrder.customerName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeOrder.phone}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                {ORDER_STATUS_STEPS[currentIndex]?.label ?? 'Processing'}
              </h2>
              <p className="font-urdu text-base text-pink-700">
                {ORDER_STATUS_STEPS[currentIndex]?.urduLabel}
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <p className="text-xs text-slate-500">Estimated Ready</p>
              <p className="text-sm font-semibold text-slate-950">{activeOrder.estimatedReady}</p>
              <p className="text-xs text-sky-700 font-medium">
                {activeOrder.paymentStatus === 'paid'
                  ? 'Payment Verified'
                  : activeOrder.paymentStatus === 'pending_verification'
                    ? 'Payment Under Check'
                    : 'Pay Cash on Delivery / Pickup'}
              </p>
            </div>
          </div>

          {/* 5-Stage Production Progress Timeline */}
          <div className="p-6 sm:p-8 border-b border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
              {ORDER_STATUS_STEPS.map((stage, idx) => {
                const completed = idx <= currentIndex;
                const isCurrent = idx === currentIndex;
                return (
                  <div key={stage.key} className="flex md:flex-col items-start gap-3 md:gap-2">
                    <div className="flex items-center w-auto md:w-full gap-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 text-xs font-bold transition-colors ${
                          completed
                            ? isCurrent
                              ? 'bg-sky-700 border-sky-700 text-white'
                              : 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-slate-300 text-slate-400'
                        }`}
                      >
                        {completed && !isCurrent ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <span className="tabular-nums">{idx + 1}</span>
                        )}
                      </div>
                      {idx < ORDER_STATUS_STEPS.length - 1 && (
                        <div
                          className={`hidden md:block flex-1 h-[2px] ${
                            idx < currentIndex ? 'bg-emerald-600' : 'bg-slate-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <p
                        className={`text-sm font-semibold ${
                          completed ? 'text-slate-950' : 'text-slate-400'
                        }`}
                      >
                        {stage.label}
                      </p>
                      <p className="text-xs text-slate-500 leading-snug">{stage.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Assigned Machine & Items */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-sm font-bold text-slate-950">Order Items</h3>
              {activeOrder.items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-3.5 pb-4 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <ProductImage
                      src={item.image}
                      alt={item.productName}
                      imagePosition={item.imagePosition}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-slate-950">{item.productName}</p>
                      <span className="text-sm font-semibold text-slate-950 tabular-nums">
                        {formatPKR(item.lineTotal)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Qty {item.quantity} · {item.selectedStock} · {item.selectedFinish}
                      {item.dimensions ? ` · ${item.dimensions}` : ''}
                    </p>
                    {item.designFileName && (
                      <p className="text-xs text-sky-700 mt-0.5 font-mono truncate">
                        File: {item.designFileName}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-slate-50 rounded-xl p-5 space-y-3 text-sm h-fit">
              <div className="flex items-center gap-2 font-semibold text-slate-950">
                <Printer className="w-4 h-4 text-sky-700" />
                <span>Press Assignment</span>
              </div>
              <p className="text-xs text-slate-600">{activeOrder.assignedMachine}</p>

              <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-medium text-slate-900">
                    {PAYMENT_METHOD_LABELS[activeOrder.paymentMethod].label}
                  </span>
                </div>
                {activeOrder.transactionRef && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Reference / TID</span>
                    <span className="font-mono text-slate-900">{activeOrder.transactionRef}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">Fulfillment</span>
                  <span className="font-medium text-slate-900 capitalize">
                    {activeOrder.deliveryType}
                  </span>
                </div>
                <p className="text-slate-500 pt-1">{activeOrder.address}</p>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-bold text-slate-950">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPKR(activeOrder.total)}</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum! I am checking status for Order *${activeOrder.id}* (${activeOrder.customerName}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Update on WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
