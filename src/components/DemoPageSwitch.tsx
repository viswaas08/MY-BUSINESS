import React from 'react';
import { Home, ShoppingBag, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';

interface DemoPageSwitchProps {
  pageView: 'landing' | 'order';
  onChange: (view: 'landing' | 'order') => void;
  orderLabel: string;
  brandName: string;
  accentClass?: string;
  dark?: boolean;
}

export const DemoPageSwitch: React.FC<DemoPageSwitchProps> = ({
  pageView,
  onChange,
  orderLabel,
  brandName,
  accentClass = 'bg-[#33cc7a] text-[#1b1411]',
  dark = true,
}) => {
  const switchView = (view: 'landing' | 'order') => {
    onChange(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`border-b transition-colors ${
        dark
          ? 'bg-black/25 border-white/10 text-white'
          : 'bg-white/90 border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => switchView('landing')}
            className={`demo-pill-fluid inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
              pageView === 'landing'
                ? accentClass
                : dark
                  ? 'bg-white/5 text-white/75 hover:bg-white/15 hover:text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Landing Page</span>
          </button>

          <button
            type="button"
            onClick={() => switchView('order')}
            className={`demo-pill-fluid inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
              pageView === 'order'
                ? accentClass
                : dark
                  ? 'bg-white/5 text-white/75 hover:bg-white/15 hover:text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{orderLabel}</span>
          </button>
        </div>

        <a
          href={getWhatsAppUrl(`Hi ${brandName}, I have an enquiry from your website.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`demo-pill-fluid inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
            dark
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500 hover:text-slate-950'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">WhatsApp Enquiry</span>
          <span className="xs:hidden">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
