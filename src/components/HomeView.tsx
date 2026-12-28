import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatPKR,
  MACHINES,
  SHOP_INFO,
} from '../data/catalog';
import { ProductImage } from './ProductImage';

const HERO_PHRASES = [
  { text: 'same-day', color: 'text-sky-700' },
  { text: 'urgent flex', color: 'text-pink-700' },
  { text: 'luxury card', color: 'text-amber-700' },
  { text: 'custom box', color: 'text-emerald-700' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

// Exact 15-item menu order from Al-Haram Printers shop banner photo (right-to-left Urdu rows)
const BANNER_MENU_IDS = [
  'key-ring',
  'visiting-cards',
  'bill-book',
  'school-copy',
  'letter-pad',
  'ishtehar',
  'packing-label',
  'flex-banner',
  'sticker',
  'colony-naqsha',
  'shadi-cards',
  'color-print',
  'suit-dabba',
  'cream-dabbi',
  'catalog',
];

const OrnamentDivider: React.FC<{ tone?: 'dark' | 'warm' }> = ({ tone = 'dark' }) => {
  const line = tone === 'warm' ? 'bg-[#a6835c]/40' : 'bg-slate-300';
  const accent = tone === 'warm' ? 'text-[#7c5028]' : 'text-sky-700';
  return (
    <div className="flex items-center justify-center gap-3 my-2" aria-hidden="true">
      <span className={`h-px w-14 sm:w-24 ${line}`} />
      <svg viewBox="0 0 24 24" className={`w-4 h-4 ${accent}`} fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
      <span className={`h-px w-14 sm:w-24 ${line}`} />
    </div>
  );
};

export const HomeView: React.FC = () => {
  const { products, setView, setBookingProduct, reviews } = useStore();
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const bannerMenuItems = BANNER_MENU_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* 1. Home Hero — Bold Italic Text Directly Over Bright Canon imagePRESS */}
      <section className="w-full bg-white border-b border-slate-200 overflow-hidden">
        {/* Full-Width Single Hero Canvas — Bold Italic Text Directly ON TOP of the Bright Canon Machine Photo */}
        <div className="relative w-full overflow-hidden bg-slate-100 min-h-[520px] sm:min-h-[560px] lg:min-h-[610px] flex items-center">
          {/* Full-Bleed Natural Canon imagePRESS Machine Photo Underneath */}
          <ProductImage
            src={SHOP_INFO.proDigitalPressImage}
            alt="Flagship Canon imagePRESS commercial digital production press at Al-Haram Printers"
            loading="eager"
            imagePosition="right center"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Soft Light Left-Edge Feather ONLY Behind Text — No Dark Tint, No Solid Card Box */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/82 to-white/10 lg:via-white/75 lg:to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 to-transparent pointer-events-none lg:hidden"
          />

          {/* Foreground Left-Aligned Bold Italic Serif Typography (Original Site Colors) */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-2xl text-left space-y-3 sm:space-y-4"
            >
              {/* Small Bold Italic Eyebrow + Urdu Brand Name */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-hero-serif italic font-bold text-lg sm:text-xl text-slate-900 tracking-wide">
                  Welcome to
                </p>
                <span aria-hidden="true" className="text-sky-600/70">·</span>
                <motion.p
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-urdu text-xl sm:text-2xl font-bold animate-ink-flow leading-relaxed"
                >
                  {SHOP_INFO.urduName}
                </motion.p>
              </div>

              {/* Bold Italic Serif Headline with Original Site Palette & Animated Cycling Word */}
              <div className="inline-block">
                <h1 className="font-hero-serif italic font-extrabold text-3xl sm:text-5xl lg:text-[3.4rem] text-slate-950 tracking-tight leading-[1.08] drop-shadow-[0_1px_12px_rgba(255,255,255,0.9)]">
                  Industrial printing, crafted for{' '}
                  <span className="inline-block whitespace-nowrap">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={HERO_PHRASES[phraseIdx].text}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className={`inline-block ${HERO_PHRASES[phraseIdx].color}`}
                      >
                        {HERO_PHRASES[phraseIdx].text}
                      </motion.span>
                    </AnimatePresence>
                  </span>{' '}
                  deadlines.
                </h1>

                {/* Signature Sweeping Curved Underline in Original CMYK Gradient */}
                <svg
                  viewBox="0 0 420 14"
                  fill="none"
                  aria-hidden="true"
                  className="w-60 sm:w-96 lg:w-[430px] h-3.5 mt-2"
                >
                  <defs>
                    <linearGradient id="heroCurveInk" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0284c7" />
                      <stop offset="50%" stopColor="#db2777" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 10C110 3 285 2 416 8"
                    stroke="url(#heroCurveInk)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Clean Subtitle Paragraph */}
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed max-w-xl font-medium">
                Book outdoor flex banners, luxury visiting cards, velvet shadi cards, gold-foil
                suit boxes, Umrah Mubarak bags &amp; bottles, and custom printed pens directly
                from our Faisalabad press floor.
              </p>

              <p className="text-xs sm:text-sm font-semibold text-sky-800">
                3, Press Market, Aminpur Bazar, Clock Tower, Faisalabad
              </p>

              {/* Action Buttons Directly Inside the Hero */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setView('services')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-950 hover:bg-sky-700 text-white text-sm font-bold shadow-md transition-colors whitespace-nowrap shrink-0"
                >
                  Browse All {products.length} Services
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum Al-Haram Printers! I want to book a printing order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-md transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp {SHOP_INFO.phonePrimary}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Signature Seasonal Spotlight — Decorated Umrah Mubarak Bags & Bottles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Decorated Section Opening Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            Featured Seasonal Collection
          </p>
          <div className="inline-block">
            <h2 className="font-hero-serif italic font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-slate-950 tracking-tight leading-[1.15]">
              Welcome Back with{' '}
              <span className="text-ink-gradient pr-1">Umrah Mubarak</span>
            </h2>
            <svg
              viewBox="0 0 340 10"
              fill="none"
              aria-hidden="true"
              className="w-56 sm:w-72 h-2.5 mx-auto mt-1.5"
            >
              <defs>
                <linearGradient id="umrahCurve" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="50%" stopColor="#db2777" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>
              <path
                d="M4 7C92 2 248 2 336 6.5"
                stroke="url(#umrahCurve)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <OrnamentDivider tone="warm" />
          <p className="font-urdu text-lg sm:text-xl text-[#7c5028] font-semibold">
            عمرہ مبارک تبرک بیگز اور آبِ زم زم بوتل لیبلز — نفیس پرنٹنگ اور بروقت تیاری
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden bg-white border border-amber-200/70 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch group"
        >
          {/* Thin top signature CMYK accent hairline */}
          <div aria-hidden="true" className="cmyk-bar h-[3px] w-full absolute top-0 inset-x-0 z-10" />

          <div className="lg:col-span-7 overflow-hidden bg-[#efe4d4] aspect-[3/2] lg:aspect-auto">
            <ProductImage
              src={SHOP_INFO.umrahShowcaseImage}
              alt="Al-Haram Printers Umrah Mubarak Gift Bag and Zamzam Bottles"
              className="w-full h-full object-cover group-hover:scale-[1.03]"
              imagePosition="center center"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-4 sm:space-y-5 bg-gradient-to-br from-white via-[#fffdf9] to-amber-50/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-sky-700">Signature Seasonal Edition</span>
              <span className="text-xs text-slate-500 font-medium">Same-Day / 24 hrs</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Umrah Mubarak Gift Bags &amp; Zamzam Bottles
            </h3>
            <p className="font-urdu text-xl text-pink-700 font-bold leading-relaxed">
              عمرہ مبارک تبرک بیگز اور آبِ زم زم بوتلیں دستیاب ہیں
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Premium matte-laminated ivory gift bags with twisted rope handles paired with
              waterproof custom-printed Zamzam bottle labels — prepared neatly for welcoming
              family and guests home with dignity and care.
            </p>

            {/* Clean understated highlights */}
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
                <span>300gsm ivory rope-handle bags with fine Kaaba print</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" aria-hidden="true" />
                <span>Waterproof custom Abe-Zamzam bottle labels (250ml &amp; 500ml)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-600 shrink-0" aria-hidden="true" />
                <span>Same-day &amp; 24-hour dispatch across Faisalabad</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-amber-200/60 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-slate-950 tabular-nums">
                {formatPKR(products.find((p) => p.id === 'umrah-bags-bottles')?.basePrice ?? 145)}
              </span>
              <span className="text-xs text-slate-500">per set (bag + bottle label)</span>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => {
                  const target = products.find((p) => p.id === 'umrah-bags-bottles');
                  if (target) setBookingProduct(target);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-950 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                Order Umrah Sets Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum Al-Haram Printers! I want to order Umrah Mubarak Bags & Bottles.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:border-emerald-600 hover:text-emerald-700 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Complete 15-Item Decorated Urdu & English Print Menu (Exact match to shop flex menu!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <p className="text-xs font-semibold text-pink-700">Complete Shop Menu</p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Every Service on Our <span className="text-ink-gradient">Press Menu</span>
          </h2>
          <OrnamentDivider />
          <p className="font-urdu text-xl text-slate-700">
            ارجنٹ فلیکس، شادی کارڈ، بل بک، سوٹ ڈبہ اور مکمل کمرشل پرنٹنگ مینو
          </p>
        </div>

        {/* All 15 items arranged in a crisp 3-column desktop grid — every single card has its OWN UNIQUE photo! */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bannerMenuItems.map((product, idx) => (
            <motion.article
              key={product.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              custom={idx % 6}
              variants={fadeUp}
              onClick={() => setBookingProduct(product)}
              className="group cursor-pointer flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-sky-300 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f2ebe1]">
                <ProductImage
                  src={product.image}
                  alt={`${product.name} - ${product.urduName}`}
                  imagePosition={product.imagePosition}
                  className="w-full h-full group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-editorial text-lg font-bold text-slate-950 group-hover:text-sky-700 transition-colors">
                      {product.name}
                    </h3>
                    <span className="font-urdu text-base font-bold text-pink-700 leading-snug shrink-0">
                      {product.urduName}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-base font-bold text-slate-950 tabular-nums">
                      {formatPKR(product.basePrice)}
                    </span>
                    <span className="text-xs text-slate-500 ml-1.5">{product.unitLabel}</span>
                  </div>
                  <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Order Now →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Dedicated Promotional Pens Highlight (real HAVO PHARMA pen photo — zero duplication!) */}
        {(() => {
          const pensProduct = products.find((p) => p.id === 'printed-pens');
          if (!pensProduct) return null;
          return (
            <div className="mt-8 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-[#efe4d4] min-h-[260px] overflow-hidden">
                <ProductImage
                  src={pensProduct.image}
                  alt="Custom Printed Promotional Healthcare Ballpoint Pens by Al-Haram Printers"
                  className="w-full h-full hover:scale-105"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-700">Featured Promotional Printing</span>
                  <span className="font-urdu text-lg text-pink-700 font-bold">{pensProduct.urduName}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Custom Logo Promotional Ballpoint Pens
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Exact full-color corporate branding for pharmacies, clinics, schools, and marketing
                  campaigns — starting at <strong className="text-slate-950 tabular-nums">{formatPKR(pensProduct.basePrice)}</strong> {pensProduct.unitLabel}.
                </p>
                <div className="pt-1">
                  <button
                    onClick={() => setBookingProduct(pensProduct)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-950 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
                  >
                    Book Printed Pens
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 4. In-House Printing Machines Section (unique machine shots only!) */}
      <section className="bg-slate-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-sky-400">5 Real Industrial &amp; Digital Presses</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Direct from our machines — zero middlemen.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Every flex roll, rigid suit box, foil wedding card, and glossy catalog runs inside
                our Press Market workshop on commercial presses.
              </p>
            </div>
            <button
              onClick={() => setView('machines')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-sky-50 text-slate-950 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              View All {MACHINES.length} Machines
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MACHINES.slice(0, 3).map((machine) => (
              <div
                key={machine.id}
                onClick={() => setView('machines')}
                className="cursor-pointer group rounded-xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-sky-500/60 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ProductImage
                    src={machine.image}
                    alt={machine.name}
                    className="w-full h-full group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="font-urdu text-base text-amber-300">{machine.urduTag}</p>
                  <h3 className="text-base font-semibold text-white">{machine.name}</h3>
                  <p className="text-xs text-slate-400 tabular-nums">
                    {machine.maxWidth} · {machine.dailyCapacity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews + Exact Faisalabad Location Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold text-pink-700 mb-1">Verified Local Clients</p>
              <h2 className="font-editorial text-3xl font-bold text-slate-950 tracking-tight">
                Trusted across Faisalabad markets &amp; brands
              </h2>
            </div>
            <button
              onClick={() => setView('reviews')}
              className="text-sm font-semibold text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0"
            >
              Read all &amp; write a review →
            </button>
          </div>

          <div className="mt-8 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="animate-marquee flex items-stretch gap-5 py-1">
              {[...reviews, ...reviews].map((rev, idx) => (
                <article
                  key={`${rev.id}-${idx}`}
                  className="w-[310px] sm:w-[360px] shrink-0 bg-white border border-slate-200 hover:border-sky-400 rounded-xl p-6 flex flex-col justify-between gap-5 shadow-sm transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-500' : 'text-slate-200'}`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap">
                        {rev.date}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-normal">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white ${
                        idx % 3 === 0
                          ? 'bg-sky-700'
                          : idx % 3 === 1
                            ? 'bg-pink-700'
                            : 'bg-amber-600'
                      }`}
                    >
                      {rev.customerName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-950 truncate">
                        {rev.customerName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {rev.businessName} · {rev.serviceOrdered}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Location Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-pink-700">
              <MapPin className="w-4 h-4" />
              Exact Shop Location
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {SHOP_INFO.address}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Visit our counter right inside Press Market off Aminpur Bazar near Clock Tower
              for sample paper books, urgent flex pickups, and direct offset proofing.
            </p>
            <div className="text-sm text-slate-700 space-y-1 tabular-nums">
              <p><strong>WhatsApp / Mobile:</strong> {SHOP_INFO.phonePrimary}</p>
              <p><strong>Alternate:</strong> {SHOP_INFO.phoneSecondary} · <strong>Ph:</strong> {SHOP_INFO.landline}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
              >
                Open Google Maps Pin
              </a>
              <button
                onClick={() => setView('location')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
              >
                View Live Map
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[260px] bg-slate-100 relative overflow-hidden">
            <ProductImage
              src={SHOP_INFO.mapSnapshotImage}
              alt="Al Harm Printers pin location map off Aminpur Bazar Faisalabad"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
