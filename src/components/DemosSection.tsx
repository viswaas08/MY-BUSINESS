import React, { useState } from 'react';
import { Sparkles, Store, X } from 'lucide-react';
import { demosData } from '../data/demos';
import { DemoCard } from './DemoCard';
import { useLanguage } from '../context/LanguageContext';
import { useBrandCustomizer } from '../context/BrandCustomizerContext';
import { useReveal } from '../utils/useReveal';

export const DemosSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { customBrandName, setCustomBrandName, resetCustomBrandName } = useBrandCustomizer();
  const [filter, setFilter] = useState<string>('All');

  useReveal([filter]);

  const categories = [
    { key: 'All', label: t.demos.filterAll },
    { key: 'Food & Dining', label: lang === 'ta' ? 'உணவு & டைனிங்' : 'Food & Dining' },
    { key: 'Beverages & Bites', label: lang === 'ta' ? 'கஃபே & பானங்கள்' : 'Beverages & Bites' },
    { key: 'Sweets & Treats', label: lang === 'ta' ? 'பேக்கரி & இனிப்புகள்' : 'Sweets & Treats' },
    { key: 'Beauty & Wellness', label: lang === 'ta' ? 'அழகு & சலூன்' : 'Beauty & Wellness' },
    { key: 'Health & Fitness', label: lang === 'ta' ? 'உடற்பயிற்சி & ஜிம்' : 'Health & Fitness' },
    { key: 'Retail & Groceries', label: lang === 'ta' ? 'மளிகை & கடைகள்' : 'Retail & Groceries' },
    { key: 'Education & Coaching', label: lang === 'ta' ? 'கல்வி & டியூஷன்' : 'Education & Coaching' },
    { key: 'Healthcare & Wellness', label: lang === 'ta' ? 'மருத்துவம் & கிளினிக்' : 'Healthcare & Wellness' }
  ];

  const filteredDemos = filter === 'All'
    ? demosData
    : demosData.filter((d) => d.categoryTag === filter);

  return (
    <section id="demos" aria-labelledby="demos-title">
      <div className="demos__sheet m-band-2" aria-hidden="true" />
      <div className="l-wrap space-y-10 sm:space-y-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end" data-reveal>
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1b1411] text-[#faf5f0]">
              <Sparkles className="w-3.5 h-3.5 text-[#33cc7a]" />
              <span>{t.demos.badge}</span>
            </span>
            <h2 className="m-text-3 text-[#1b1411]" id="demos-title">
              {t.demos.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="m-text-4 text-[#66574f]">{t.demos.subtitle}</p>
          </div>
        </div>

        {/* Interactive Live Brand Preview & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5" data-reveal style={{ '--reveal-i': 1 } as React.CSSProperties}>
          {/* Live Brand Name Input */}
          <div className="w-full lg:max-w-md">
            <div className="demos__brand-box p-1.5 sm:p-2 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#33cc7a] text-[#1b1411] flex items-center justify-center shrink-0 shadow-sm">
                <Store className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={customBrandName}
                onChange={(e) => setCustomBrandName(e.target.value)}
                placeholder={lang === 'ta' ? 'உங்கள் பிராண்ட் பெயரை உள்ளிடுக (உதா: ராயல் பிரியாணி)...' : 'Type your brand name (e.g. Royal Biryani)...'}
                className="flex-1 bg-transparent text-xs sm:text-sm text-[#1b1411] placeholder-[#66574f]/70 focus:outline-none pr-2"
              />
              {customBrandName && (
                <button
                  onClick={resetCustomBrandName}
                  className="p-1.5 rounded-full text-[#66574f] hover:text-[#1b1411] hover:bg-[#eee5dc] transition cursor-pointer"
                  title="Clear brand name"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {customBrandName && (
              <p className="text-xs text-[#1b1411] mt-2 font-semibold flex items-center gap-1.5 pl-2 animate-fadeIn">
                <span className="w-2 h-2 rounded-full bg-[#33cc7a]" />
                <span>
                  {lang === 'ta'
                    ? 'அனைத்து மாதிரிகளும் உங்கள் பிராண்டிற்கு மாறின!'
                    : `Live preview active: All demos updated to "${customBrandName}"`}
                </span>
              </p>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:flex-wrap lg:justify-end">
            {categories.map((cat) => {
              const active = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setFilter(cat.key)}
                  className={`demos__filter demo-pill-fluid px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'demos__filter--active' : ''
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Demos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {filteredDemos.map((demo, idx) => (
            <DemoCard key={demo.id} demo={demo} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
