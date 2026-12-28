import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Upload, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, formatPKR } from '../data/catalog';
import { ProductImage } from './ProductImage';

export const BookingModal: React.FC = () => {
  const { bookingProduct, setBookingProduct, addToCart, setIsCartOpen } = useStore();

  const [selectedFinish, setSelectedFinish] = useState('');
  const [selectedStock, setSelectedStock] = useState('');
  const [qty, setQty] = useState(1);
  const [widthFt, setWidthFt] = useState(10);
  const [heightFt, setHeightFt] = useState(4);
  const [urgent, setUrgent] = useState(false);
  const [designFileName, setDesignFileName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (bookingProduct) {
      setSelectedFinish(bookingProduct.finishes[0] ?? '');
      setSelectedStock(bookingProduct.stocks[0] ?? '');
      setQty(bookingProduct.defaultQty);
      setWidthFt(bookingProduct.id === 'colony-naqsha' ? 6 : 10);
      setHeightFt(bookingProduct.id === 'colony-naqsha' ? 4 : 4);
      setUrgent(false);
      setDesignFileName('');
      setNotes('');
    }
  }, [bookingProduct]);

  if (!bookingProduct) return null;

  const isSqft = bookingProduct.pricingMode === 'sqft';
  const safeW = Math.max(1, Number(widthFt) || 1);
  const safeH = Math.max(1, Number(heightFt) || 1);
  const sqft = safeW * safeH;

  const baseUnitCost = isSqft ? bookingProduct.basePrice * sqft : bookingProduct.basePrice;
  const finishMultiplier =
    selectedFinish.toLowerCase().includes('foil') ||
    selectedFinish.toLowerCase().includes('spot uv')
      ? 1.18
      : selectedFinish.toLowerCase().includes('laser')
        ? 1.15
        : 1;
  const rushFee = urgent ? Math.max(350, Math.round(baseUnitCost * qty * 0.15)) : 0;
  const subtotal = Math.round(baseUnitCost * qty * finishMultiplier) + rushFee;
  const unitPrice = Math.round(subtotal / qty);

  const handleAdd = () => {
    addToCart({
      productId: bookingProduct.id,
      productName: bookingProduct.name,
      urduName: bookingProduct.urduName,
      image: bookingProduct.image,
      imagePosition: bookingProduct.imagePosition,
      quantity: qty,
      unitPrice,
      lineTotal: subtotal,
      selectedFinish,
      selectedStock,
      dimensions: isSqft ? `${safeW} × ${safeH} ft (${sqft} sq.ft)` : undefined,
      urgent,
      designFileName: designFileName || undefined,
      notes: notes.trim() || undefined,
    });
    setBookingProduct(null);
    setIsCartOpen(true);
  };

  const whatsappSummary = [
    `Assalam-o-Alaikum Al-Haram Printers!`,
    `I want to order: ${bookingProduct.name} (${bookingProduct.urduName})`,
    isSqft ? `Size: ${safeW} × ${safeH} ft (${sqft} sq.ft)` : null,
    `Quantity: ${qty}`,
    `Material: ${selectedStock}`,
    `Finish: ${selectedFinish}`,
    urgent ? `Urgent Same-Day Rush: Yes` : null,
    designFileName ? `Artwork File: ${designFileName}` : null,
    notes ? `Notes: ${notes}` : null,
    `Estimated Total: ${formatPKR(subtotal)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={`Configure ${bookingProduct.name}`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
        >
          {/* Left Visual Summary */}
          <div className="md:col-span-5 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col">
            <div className="aspect-[4/3] md:aspect-auto md:h-60 overflow-hidden bg-slate-100">
              <ProductImage
                src={bookingProduct.image}
                alt={bookingProduct.name}
                imagePosition={bookingProduct.imagePosition}
                imageScale={bookingProduct.imageScale}
                className="w-full h-full"
              />
            </div>
            <div className="p-5 space-y-3 flex-1">
              <p className="font-urdu text-lg text-pink-700 leading-none">
                {bookingProduct.urduName}
              </p>
              <h2 className="text-xl font-bold text-slate-950">{bookingProduct.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{bookingProduct.shortDesc}</p>
              <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 space-y-1">
                <p>
                  <strong className="text-slate-800">Machine:</strong> {bookingProduct.machineName}
                </p>
                <p>
                  <strong className="text-slate-800">Standard Ready:</strong> {bookingProduct.turnaround}
                </p>
              </div>
            </div>
          </div>

          {/* Right Configurator */}
          <div className="md:col-span-7 p-6 space-y-5 relative">
            <button
              onClick={() => setBookingProduct(null)}
              aria-label="Close configurator"
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-8">
              <h3 className="text-base font-bold text-slate-950">Configure your print job</h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Base rate: {formatPKR(bookingProduct.basePrice)} {bookingProduct.unitLabel}
              </p>
            </div>

            {isSqft && (
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Width (ft)</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={widthFt}
                    onChange={(e) => setWidthFt(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 tabular-nums focus:border-sky-600 focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Height (ft)</span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 tabular-nums focus:border-sky-600 focus:outline-none"
                  />
                </label>
                <p className="col-span-2 text-xs text-sky-700 font-medium tabular-nums">
                  Total area: {sqft} sq.ft per banner
                </p>
              </div>
            )}

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Paper / Material Stock</span>
              <select
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 focus:outline-none"
              >
                {bookingProduct.stocks.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Finishing Option</span>
              <select
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 focus:outline-none"
              >
                {bookingProduct.finishes.map((fn) => (
                  <option key={fn} value={fn}>
                    {fn}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-700">
                  Quantity {bookingProduct.pricingMode === 'pack' ? '(Packs)' : ''}
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  Min {bookingProduct.minQty} · Step {bookingProduct.qtyStep}
                </p>
              </div>
              <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(bookingProduct.minQty, q - bookingProduct.qtyStep))}
                  className="w-10 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-14 text-center text-sm font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + bookingProduct.qtyStep)}
                  className="w-10 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <div>
                <span className="text-sm font-medium text-slate-900 block">Urgent Priority Run</span>
                <span className="text-xs text-slate-500">Jump queue for fastest same-day press slot</span>
              </div>
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="w-4 h-4 accent-sky-600"
              />
            </label>

            <div className="space-y-2">
              <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-dashed border-slate-300 hover:border-sky-500 cursor-pointer text-xs text-slate-600 transition-colors">
                <Upload className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="truncate">
                  {designFileName
                    ? `Attached: ${designFileName}`
                    : 'Attach design reference (PDF / CDR / JPG / PNG) or send on WhatsApp'}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf,.cdr,.ai,.psd"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setDesignFileName(file.name);
                  }}
                />
              </label>

              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Design text, phone number to print, or color notes..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-600">Estimated Total</span>
                <span className="text-2xl font-extrabold text-slate-950 tabular-nums">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
