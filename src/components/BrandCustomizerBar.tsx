import React, { useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  Store,
  Tag,
  Wand2,
  X
} from 'lucide-react';
import { useBrandCustomizer } from '../context/BrandCustomizerContext';

interface BrandCustomizerBarProps {
  businessType: string;
  defaultBrandName: string;
}

const PRESETS_BY_TYPE: Record<string, string[]> = {
  Restaurant: ['Madras Biryani Club', 'Anand Bhavan', 'Spice Route Deluxe', 'Royal Chettinad Kitchen'],
  Cafe: ['Aroma Craft Cafe', 'Bean & Bloom', 'Mocha Corner', 'The Roasted Bean'],
  Bakery: ['Sweet Crumbs Patisserie', 'Golden Oven Bakes', 'Butter & Whisk', 'Velvet Frosting'],
  'Retail Shop': ['Sri Murugan Supermarket', 'Daily Fresh Mart', 'Town Grocers', 'Evergreen Retail'],
  Shop: ['Sri Murugan Supermarket', 'Daily Fresh Mart', 'Town Grocers', 'Evergreen Retail'],
  Salon: ['Aura Unisex Salon', 'Glow & Glamour Lounge', 'Scissors & Style', 'Urban Cut & Spa'],
  Gym: ['IronPulse Fitness Club', 'FitZone Crossfit', 'Spartan Gym 24/7', 'Titan Strength Arena'],
  'Tuition Centre': ['Apex Learning Academy', 'Bright Minds Classes', 'Vidya Coaching Institute', 'Pinnacle Scholars'],
  Tuition: ['Apex Learning Academy', 'Bright Minds Classes', 'Vidya Coaching Institute', 'Pinnacle Scholars'],
  Clinic: ['CareWell Polyclinic', 'Arogya Family Health', 'City Smile Dental', 'LifeLine Medicare'],
};

export const BrandCustomizerBar: React.FC<BrandCustomizerBarProps> = ({
  businessType,
  defaultBrandName,
}) => {
  const { customBrandName, setCustomBrandName, resetCustomBrandName, getBrandName } = useBrandCustomizer();
  const [minimized, setMinimized] = useState(false);
  const presets = PRESETS_BY_TYPE[businessType] || ['Viswaas Enterprise', 'Royal Traders', 'Premier Store'];

  const effectiveName = getBrandName(defaultBrandName);
  const isCustomized = !!customBrandName.trim();

  if (minimized) {
    return (
      <aside aria-label="Brand Customizer" className="sticky top-0 z-40 bg-[#1b1411]/95 backdrop-blur-md border-b border-[#faf5f0]/10 text-[#faf5f0] px-3 sm:px-6 py-2 shadow-md flex items-center justify-between text-xs transition-all duration-300">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-[#33cc7a] animate-pulse shrink-0" />
          <span className="text-[#b8aba3] text-[11px]">Live Brand:</span>
          <span className="font-bold text-[#33cc7a] truncate max-w-[160px] sm:max-w-none">{effectiveName}</span>
        </div>
        <button
          onClick={() => setMinimized(false)}
          className="demo-pill-fluid inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#33cc7a] text-[#1b1411] text-[11px] font-bold cursor-pointer shrink-0 hover:brightness-105"
        >
          <Wand2 className="w-3 h-3" />
          <span>Customize</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </aside>
    );
  }

  return (
    <aside aria-label="Live Demo Customizer" className="sticky top-0 z-40 bg-[#1b1411]/95 backdrop-blur-md text-[#faf5f0] border-b border-[#faf5f0]/12 shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 space-y-2">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center justify-between sm:justify-start gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#33cc7a] flex items-center justify-center text-[#1b1411] shrink-0 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#33cc7a] flex items-center gap-1.5">
                  <span>Live Brand Preview</span>
                  {isCustomized && (
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#33cc7a]/20 text-[#33cc7a] border border-[#33cc7a]/35">
                      Active
                    </span>
                  )}
                </span>
                <span className="text-[10px] text-[#b8aba3] hidden xs:block">
                  Type your business name below to preview this demo with your brand.
                </span>
              </div>
            </div>

            <button
              onClick={() => setMinimized(true)}
              className="sm:hidden p-1.5 rounded-full text-[#b8aba3] hover:text-[#faf5f0] hover:bg-white/10 transition cursor-pointer"
              title="Minimize customizer"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

          {/* Input Box & Reset Button */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-72">
              <input
                type="text"
                value={customBrandName}
                onChange={(e) => setCustomBrandName(e.target.value)}
                placeholder={`e.g. ${presets[0]}...`}
                className="w-full px-3 py-1.5 sm:py-2 pl-8 rounded-full bg-[#2e241f] border border-[#faf5f0]/15 focus:border-[#33cc7a] text-[#faf5f0] placeholder-[#b8aba3]/60 text-xs sm:text-sm focus:outline-none transition-colors"
              />
              <Store className="w-3.5 h-3.5 text-[#33cc7a] absolute left-3 top-2.5 sm:top-2.5" />
              {isCustomized && (
                <button
                  onClick={resetCustomBrandName}
                  className="absolute right-2.5 top-2 sm:top-2.5 text-[#b8aba3] hover:text-[#faf5f0] cursor-pointer"
                  title="Clear custom name"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {isCustomized && (
              <button
                onClick={resetCustomBrandName}
                className="demo-pill-fluid px-3 py-1.5 sm:py-2 rounded-full bg-[#2e241f] hover:bg-white/15 text-[#faf5f0] text-xs font-semibold flex items-center gap-1 border border-[#faf5f0]/15 shrink-0 cursor-pointer"
                title="Restore default demo brand name"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

            <button
              onClick={() => setMinimized(true)}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#2e241f] hover:bg-white/15 text-[#b8aba3] hover:text-[#faf5f0] text-xs transition cursor-pointer"
              title="Minimize customizer bar"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Hide</span>
            </button>
          </div>
        </div>

        {/* Quick Industry Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5 pb-0.5">
          <span className="text-[10px] uppercase font-bold text-[#b8aba3] whitespace-nowrap shrink-0 flex items-center gap-1 mr-1">
            <Tag className="w-3 h-3 text-[#33cc7a]" />
            <span>Try Quick Brand:</span>
          </span>
          {presets.map((preset) => {
            const isSelected = customBrandName === preset;
            return (
              <button
                key={preset}
                onClick={() => setCustomBrandName(preset)}
                className={`demo-pill-fluid px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#33cc7a] text-[#1b1411] border-[#33cc7a] font-bold shadow-xs'
                    : 'bg-[#2e241f] text-[#faf5f0]/80 border-[#faf5f0]/10 hover:bg-white/10 hover:text-[#faf5f0]'
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
