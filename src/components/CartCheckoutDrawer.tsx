import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatPKR,
  PAYMENT_METHOD_LABELS,
  SHOP_INFO,
} from '../data/catalog';
import { Order, PaymentMethod } from '../types/store';
import { ProductImage } from './ProductImage';

type Step = 'cart' | 'checkout' | 'done';

export const CartCheckoutDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    createOrder,
    setView,
    setTrackedOrderId,
  } = useStore();

  const [step, setStep] = useState<Step>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('delivery');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('jazzcash');
  const [transactionRef, setTransactionRef] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const closeDrawer = () => {
    setIsCartOpen(false);
    window.setTimeout(() => {
      if (step === 'done') setStep('cart');
      setError('');
    }, 220);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid mobile number (e.g. 0300-1234567).');
      return;
    }
    if (deliveryType === 'delivery' && !address.trim()) {
      setError('Please enter your delivery address in Faisalabad.');
      return;
    }
    if (
      (paymentMethod === 'jazzcash' ||
        paymentMethod === 'easypaisa' ||
        paymentMethod === 'bank') &&
      !transactionRef.trim()
    ) {
      setError(`Please enter your ${PAYMENT_METHOD_LABELS[paymentMethod].label} Transaction ID (TID) or reference.`);
      return;
    }
    if (paymentMethod === 'card' && cardLast4.replace(/\D/g, '').length < 12) {
      setError('Please enter a valid card number for demo payment verification.');
      return;
    }

    setError('');
    const finalFee = deliveryType === 'pickup' ? 0 : deliveryFee;
    const finalTotal = cartSubtotal + finalFee;
    const order = createOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryType,
      address:
        deliveryType === 'pickup'
          ? 'Shop Pickup — 3 Press Market, Aminpur Bazar, Faisalabad'
          : address.trim(),
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee: finalFee,
      total: finalTotal,
      paymentMethod,
      paymentStatus:
        paymentMethod === 'cod'
          ? 'cod'
          : paymentMethod === 'card'
            ? 'paid'
            : 'pending_verification',
      transactionRef:
        paymentMethod === 'card'
          ? `CARD-${cardLast4.replace(/\D/g, '').slice(-4)}`
          : transactionRef.trim() || undefined,
      assignedMachine:
        cart[0]?.productId === 'flex-banner' || cart[0]?.productId === 'colony-naqsha'
          ? 'Mimaki Wide-Format Solvent Printer'
          : cart[0]?.productId === 'printed-pens' || cart[0]?.productId === 'packing-label'
            ? 'Roland Eco-Solvent Plotter & Cutter'
            : cart[0]?.productId === 'color-print'
              ? 'Epson EcoTank Color Photo Printer'
              : cart[0]?.productId === 'umrah-bags-bottles' || cart[0]?.productId === 'shadi-cards'
                ? 'Canon imagePRESS Commercial Digital Press'
                : 'Heidelberg 4-Color Offset Press',
      estimatedReady: cart.some((i) => i.urgent) ? 'Today (Urgent Queue)' : 'Within 24–48 hrs',
    });

    setPlacedOrder(order);
    setStep('done');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setTransactionRef('');
    setCardLast4('');
    setCardExpiry('');
  };

  const finalDeliveryFee = deliveryType === 'pickup' ? 0 : deliveryFee;
  const finalCheckoutTotal = cartSubtotal + finalDeliveryFee;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag and checkout">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-slate-900" />
                <h2 className="text-lg font-bold text-slate-950">
                  {step === 'cart'
                    ? `Your Bag (${cart.length})`
                    : step === 'checkout'
                      ? 'Checkout & Payment'
                      : 'Order Confirmed'}
                </h2>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close bag"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'cart' && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16">
                      <ShoppingBag className="w-10 h-10 text-slate-300" />
                      <p className="text-base font-semibold text-slate-800">Your print bag is empty</p>
                      <p className="text-sm text-slate-500 max-w-xs">
                        Browse flex banners, visiting cards, printed pens, and custom boxes to get started.
                      </p>
                      <button
                        onClick={() => {
                          closeDrawer();
                          setView('services');
                        }}
                        className="mt-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
                      >
                        Browse Services
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartSubtotal < SHOP_INFO.freeDeliveryThreshold && (
                        <p className="text-xs text-sky-800 bg-sky-50 border border-sky-200 rounded-lg px-3.5 py-2.5">
                          Add <strong className="tabular-nums">{formatPKR(SHOP_INFO.freeDeliveryThreshold - cartSubtotal)}</strong> more for free Faisalabad city delivery.
                        </p>
                      )}
                      {cart.map((item) => (
                        <div
                          key={item.cartId}
                          className="flex gap-3.5 pb-4 border-b border-slate-100"
                        >
                          <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                            <ProductImage
                              src={item.image}
                              alt={item.productName}
                              imagePosition={item.imagePosition}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-bold text-slate-950 truncate">
                                {item.productName}
                              </p>
                              <button
                                onClick={() => removeFromCart(item.cartId)}
                                aria-label="Remove item"
                                className="text-slate-400 hover:text-rose-600 p-0.5"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-slate-500">
                              {item.selectedStock} · {item.selectedFinish}
                              {item.dimensions ? ` · ${item.dimensions}` : ''}
                            </p>
                            {item.urgent && (
                              <p className="text-[11px] font-semibold text-pink-700">Urgent Priority Run</p>
                            )}
                            <div className="flex items-center justify-between pt-1.5">
                              <div className="inline-flex items-center border border-slate-200 rounded-md">
                                <button
                                  onClick={() => updateCartQty(item.cartId, -1)}
                                  className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                                  aria-label="Decrease"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2.5 text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateCartQty(item.cartId, 1)}
                                  className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                                  aria-label="Increase"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-sm font-bold text-slate-950 tabular-nums">
                                {formatPKR(item.lineTotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-500">Customer Details</h3>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name / Shop Name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile / WhatsApp (0300-1234567)"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 tabular-nums focus:border-sky-600 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-slate-500">Fulfillment</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryType('delivery')}
                        className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors ${
                          deliveryType === 'delivery'
                            ? 'border-sky-600 bg-sky-50 text-sky-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        City Delivery ({deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)})
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryType('pickup')}
                        className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors ${
                          deliveryType === 'pickup'
                            ? 'border-sky-600 bg-sky-50 text-sky-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Pickup at Shop (Free)
                      </button>
                    </div>
                    {deliveryType === 'delivery' && (
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Complete address in Faisalabad (e.g. D-Ground, Susan Road, Clock Tower)"
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
                      />
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-semibold text-slate-500">Payment Method</h3>
                    <div className="space-y-2">
                      {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map((method) => {
                        const info = PAYMENT_METHOD_LABELS[method];
                        const active = paymentMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => {
                              setPaymentMethod(method);
                              setError('');
                            }}
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                              active
                                ? 'border-sky-600 bg-sky-50/70'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-slate-900">
                                {info.label}
                              </span>
                              <span className={`w-4 h-4 rounded-full border-2 ${active ? 'border-sky-600 bg-sky-600' : 'border-slate-300'}`} />
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">{info.sub}</p>
                          </button>
                        );
                      })}
                    </div>

                    {(paymentMethod === 'jazzcash' ||
                      paymentMethod === 'easypaisa' ||
                      paymentMethod === 'bank') && (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <p className="text-xs text-slate-600">
                          Send <strong className="tabular-nums">{formatPKR(finalCheckoutTotal)}</strong> to:
                          <br />
                          <strong className="text-slate-950 font-mono text-xs">
                            {PAYMENT_METHOD_LABELS[paymentMethod].accountHint}
                          </strong>
                        </p>
                        <input
                          type="text"
                          value={transactionRef}
                          onChange={(e) => setTransactionRef(e.target.value)}
                          placeholder="Enter Transaction ID (TID) / Reference"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono focus:border-sky-600 focus:outline-none"
                        />
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                          <CreditCard className="w-4 h-4" />
                          <span>Demo Card Gateway (do not enter real card)</span>
                        </div>
                        <input
                          type="text"
                          maxLength={19}
                          value={cardLast4}
                          onChange={(e) => setCardLast4(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono tabular-nums focus:border-sky-600 focus:outline-none"
                        />
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-28 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono tabular-nums focus:border-sky-600 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}
                </form>
              )}

              {step === 'done' && placedOrder && (
                <div className="py-6 space-y-5 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-emerald-700">Order Placed</p>
                    <h3 className="text-2xl font-extrabold text-slate-950 font-mono tabular-nums">
                      {placedOrder.id}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Thank you, {placedOrder.customerName}. Save your Order ID to track live printing progress.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment</span>
                      <span className="font-semibold text-slate-900">
                        {PAYMENT_METHOD_LABELS[placedOrder.paymentMethod].label}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Total Paid / Due</span>
                      <span className="font-bold text-slate-950 tabular-nums">
                        {formatPKR(placedOrder.total)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Estimated Ready</span>
                      <span className="font-medium text-slate-900">{placedOrder.estimatedReady}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      onClick={() => {
                        setTrackedOrderId(placedOrder.id);
                        closeDrawer();
                        setView('track');
                      }}
                      className="w-full py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
                    >
                      Track Order Live
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Assalam-o-Alaikum Al-Haram Printers!\nMy new Order ID is *${placedOrder.id}*.\nTotal: ${formatPKR(placedOrder.total)}\nPayment: ${PAYMENT_METHOD_LABELS[placedOrder.paymentMethod].label}${placedOrder.transactionRef ? ` (Ref: ${placedOrder.transactionRef})` : ''}\nPlease confirm my print slot.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Receipt on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>

            {step !== 'done' && cart.length > 0 && (
              <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPKR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {(step === 'checkout' ? finalDeliveryFee : deliveryFee) === 0
                        ? 'Free'
                        : formatPKR(step === 'checkout' ? finalDeliveryFee : deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-950 text-base pt-2 border-t border-slate-200">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {formatPKR(step === 'checkout' ? finalCheckoutTotal : cartTotal)}
                    </span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
                  >
                    Proceed to Payment
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="px-4 py-3 rounded-lg border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-white transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
                    >
                      Confirm &amp; Place Order
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
