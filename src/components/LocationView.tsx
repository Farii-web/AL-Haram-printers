import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SHOP_INFO } from '../data/catalog';
import { ProductImage } from './ProductImage';

export const LocationView: React.FC = () => {
  const [mapMode, setMapMode] = useState<'interactive' | 'snapshot'>('interactive');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-2 pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-pink-700">Visit Our Counter</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          Exact Location in Press Market, Faisalabad
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Find <strong className="text-slate-900">{SHOP_INFO.mapLabel}</strong> right off
          Aminpur Bazar near Clock Tower for paper samples, urgent flex pickup, and live color proofing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <p className="font-urdu text-2xl text-pink-700 font-semibold">{SHOP_INFO.urduName}</p>
              <h2 className="text-xl font-bold text-slate-950 mt-1">{SHOP_INFO.brandName}</h2>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-950">{SHOP_INFO.address}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{SHOP_INFO.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div className="space-y-1 tabular-nums">
                  <a
                    href={`tel:${SHOP_INFO.phonePrimary.replace('-', '')}`}
                    className="block font-semibold text-slate-950 hover:text-sky-700"
                  >
                    {SHOP_INFO.phonePrimary} (Primary / WhatsApp)
                  </a>
                  <a
                    href={`tel:${SHOP_INFO.phoneSecondary.replace('-', '')}`}
                    className="block text-slate-600 hover:text-sky-700"
                  >
                    {SHOP_INFO.phoneSecondary}
                  </a>
                  <a
                    href={`tel:${SHOP_INFO.landline.replace('-', '')}`}
                    className="block text-slate-600 hover:text-sky-700"
                  >
                    Landline: {SHOP_INFO.landline}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-slate-600 space-y-0.5">
                  <p className="font-medium text-slate-900">{SHOP_INFO.hours}</p>
                  <p className="text-xs">{SHOP_INFO.sundayHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-100">
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open Exact Location in Google Maps
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum! Please send me your live shop location pin in Press Market, Aminpur Bazar.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Request Pin on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
            <span className="text-xs font-semibold text-slate-700">
              Pin: Al Harm Printers, Aminpur Bazar
            </span>
            <div className="flex items-center gap-1 p-0.5 bg-slate-200 rounded-lg">
              <button
                onClick={() => setMapMode('interactive')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  mapMode === 'interactive'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Live Map
              </button>
              <button
                onClick={() => setMapMode('snapshot')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  mapMode === 'snapshot'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Shop Pin Photo
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-[380px] bg-slate-100">
            {mapMode === 'interactive' ? (
              <iframe
                title="Al-Haram Printers Exact Map Location"
                src={SHOP_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <ProductImage
                src={SHOP_INFO.mapSnapshotImage}
                alt="Exact Google Maps pin snapshot showing Al Harm Printers in Press Market Aminpur Bazar Faisalabad"
                className="w-full h-full min-h-[380px]"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
