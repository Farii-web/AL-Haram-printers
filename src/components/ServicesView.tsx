import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/catalog';
import { ProductCategory } from '../types/store';
import { ProductImage } from './ProductImage';

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'flex', label: 'Flex & Maps' },
  { id: 'cards', label: 'Cards' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'stationery', label: 'Stationery' },
  { id: 'promotional', label: 'Promotional' },
];

export const ServicesView: React.FC = () => {
  const { products, setBookingProduct } = useStore();
  const [category, setCategory] = useState<ProductCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.urduName.includes(query.trim()) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.machineName.toLowerCase().includes(q)
      );
    });
  }, [products, category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-sky-700">Complete Shop Menu</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            All Printing Services &amp; Custom Packaging
          </h1>
          <p className="text-base text-slate-600">
            Every item from our Aminpur Bazar flex menu — click any product to calculate live
            PKR pricing, attach artwork notes, and place your order online or via WhatsApp.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search flex, cards, بل بک, pens..."
            className="w-full pl-10 pr-9 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Segmented Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit max-w-full overflow-x-auto">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                active ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="catalog-tab-bg"
                  className="absolute inset-0 bg-white rounded-md shadow-sm"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center bg-white border border-slate-200 rounded-xl space-y-3">
          <p className="text-lg font-semibold text-slate-900">No services matched &ldquo;{query}&rdquo;</p>
          <p className="text-sm text-slate-500">Try searching for Flex, Visiting Card, Pen, or Suit Dabba.</p>
          <button
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="mt-2 px-4 py-2 text-sm font-semibold text-sky-700 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product) => (
            <article
              key={product.id}
              onClick={() => product.available && setBookingProduct(product)}
              className={`group flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 transition-all duration-200 ${
                product.available
                  ? 'cursor-pointer hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md'
                  : 'opacity-65 cursor-not-allowed'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  imagePosition={product.imagePosition}
                  imageScale={product.imageScale}
                  className="w-full h-full group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                    <span>{product.available ? product.turnaround : 'Temporarily Unavailable'}</span>
                    <span className="font-urdu text-sm text-pink-700 leading-none">
                      {product.urduName}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-950 group-hover:text-sky-700 transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">{product.shortDesc}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-base font-bold text-slate-950 tabular-nums">
                      {formatPKR(product.basePrice)}
                    </span>
                    <span className="text-xs text-slate-500 ml-1.5">{product.unitLabel}</span>
                  </div>
                  <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0">
                    {product.available ? 'Book Now →' : 'Paused'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
