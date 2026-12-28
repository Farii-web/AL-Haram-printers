import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, SHOP_INFO } from '../data/catalog';

export const Footer: React.FC = () => {
  const { setView } = useStore();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="cmyk-bar h-[3px] w-full" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-white tracking-tight">
              {SHOP_INFO.brandName}
            </h3>
            <p className="font-urdu text-lg text-amber-300">{SHOP_INFO.urduName}</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Commercial digital flex, offset packaging, visiting cards, wedding invitations,
              and promotional printing from the heart of Faisalabad&apos;s Press Market.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => setView('services')} className="hover:text-white transition-colors">
                  All Printing Services
                </button>
              </li>
              <li>
                <button onClick={() => setView('machines')} className="hover:text-white transition-colors">
                  Our Printing Machines
                </button>
              </li>
              <li>
                <button onClick={() => setView('track')} className="hover:text-white transition-colors">
                  Live Order Tracking
                </button>
              </li>
              <li>
                <button onClick={() => setView('reviews')} className="hover:text-white transition-colors">
                  Customer Reviews
                </button>
              </li>
              <li>
                <button onClick={() => setView('admin')} className="hover:text-white transition-colors">
                  Shop Admin Panel
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Contact &amp; Orders</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5 tabular-nums">
                  <a href={`tel:${SHOP_INFO.phonePrimary.replace('-', '')}`} className="block hover:text-white">
                    {SHOP_INFO.phonePrimary} (WhatsApp)
                  </a>
                  <a href={`tel:${SHOP_INFO.phoneSecondary.replace('-', '')}`} className="block hover:text-white">
                    {SHOP_INFO.phoneSecondary}
                  </a>
                  <a href={`tel:${SHOP_INFO.landline.replace('-', '')}`} className="block hover:text-white">
                    Ph: {SHOP_INFO.landline}
                  </a>
                </div>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl('Assalam-o-Alaikum Al-Haram Printers! I would like to inquire about a printing order.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Visit Our Press</h4>
            <p className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
              <span>{SHOP_INFO.address}</span>
            </p>
            <p className="text-xs text-slate-500">
              {SHOP_INFO.hours}
              <br />
              {SHOP_INFO.sundayHours}
            </p>
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
            >
              Open Exact Location →
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {SHOP_INFO.brandName}. All rights reserved.</span>
          <span>JazzCash · EasyPaisa · Bank Transfer · Card · Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
};
