import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, MACHINES } from '../data/catalog';
import { ProductImage } from './ProductImage';

export const MachinesView: React.FC = () => {
  const { products, setBookingProduct } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-3xl space-y-3 pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-sky-700">In-House Press Floor</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          Real industrial machines behind every print
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          All flex rolls, offset packaging cartons, vinyl labels, and foil-stamped invitations are
          produced directly on our own machines in Press Market, Faisalabad — guaranteeing crisp
          Urdu &amp; English registration, reliable ink density, and fast turnaround.
        </p>
      </div>

      <div className="space-y-10">
        {MACHINES.map((machine, idx) => {
          const linked = products.find((p) => p.id === machine.linkedProductId);
          const reverse = idx % 2 === 1;
          return (
            <motion.article
              key={machine.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 bg-slate-900 min-h-[260px] overflow-hidden ${
                  reverse ? 'lg:order-2' : ''
                }`}
              >
                <ProductImage
                  src={machine.image}
                  alt={machine.name}
                  imagePosition={machine.imagePosition}
                  className="w-full h-full hover:scale-105"
                />
              </div>

              <div
                className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                  reverse ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-sky-700">{machine.type}</span>
                    <span className="font-urdu text-base text-pink-700">{machine.urduTag}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                    {machine.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {machine.description}
                  </p>

                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <dt className="text-xs text-slate-500">Max Width</dt>
                      <dd className="text-sm font-semibold text-slate-950 mt-0.5 tabular-nums">
                        {machine.maxWidth}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Daily Output</dt>
                      <dd className="text-sm font-semibold text-slate-950 mt-0.5 tabular-nums">
                        {machine.dailyCapacity}
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-xs text-slate-500">Resolution</dt>
                      <dd className="text-sm font-semibold text-slate-950 mt-0.5 tabular-nums">
                        {machine.resolution}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs text-slate-500 pt-2">
                    <strong className="text-slate-700">Best for:</strong> {machine.bestFor}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {linked && (
                    <button
                      onClick={() => setBookingProduct(linked)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Book on This Machine
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum! I want to quote a job on your ${machine.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-emerald-600 hover:text-emerald-700 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Ask Rate
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
