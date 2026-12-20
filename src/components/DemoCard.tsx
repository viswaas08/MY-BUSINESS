import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { DemoItem } from '../data/demos';
import { useLanguage } from '../context/LanguageContext';
import { useBrandCustomizer } from '../context/BrandCustomizerContext';

interface DemoCardProps {
  demo: DemoItem;
  index?: number;
}

export const DemoCard: React.FC<DemoCardProps> = ({ demo, index = 0 }) => {
  const { t } = useLanguage();
  const { getBrandName } = useBrandCustomizer();
  const effectiveBusinessName = getBrandName(demo.businessName);

  return (
    <article
      data-reveal
      style={{ '--reveal-i': index % 4 } as React.CSSProperties}
      className="demos__card group overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Preview Image with Linea warm-espresso scrim */}
        <div className="relative h-48 sm:h-52 overflow-hidden bg-[#1b1411]">
          <img
            src={demo.previewImage}
            alt={`${demo.businessName} preview`}
            loading="lazy"
            className="w-full h-full object-cover demo-img-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b1411] via-[#1b1411]/45 to-transparent opacity-85" />

          {/* Top category badge */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#1b1411]/75 backdrop-blur-md text-[11px] font-semibold text-[#faf5f0] border border-[#faf5f0]/15">
              {demo.categoryTag}
            </span>
          </div>

          {/* Bottom title & industry */}
          <div className="absolute bottom-3.5 left-4 right-4 text-[#faf5f0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#33cc7a] block mb-0.5">
              {demo.industry}
            </span>
            <h3 className="m-text-5 text-[#faf5f0] truncate">
              {effectiveBusinessName}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#66574f] leading-relaxed min-h-[42px] line-clamp-2">
            {demo.description}
          </p>

          {/* Recommendation tag */}
          <div className="flex items-center justify-between px-3 py-2.5 rounded-2xl bg-[#eee5dc] text-xs">
            <span className="text-[#66574f] font-medium">{t.demos.recommendedPlan}</span>
            <span className="font-bold text-[#1b1411] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#33cc7a]" />
              {demo.recommendedPackage} ({demo.packagePrice})
            </span>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-2 pt-0.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#66574f] block">
              {t.demos.keyFeatures}
            </span>
            <ul className="space-y-1.5">
              {demo.features.slice(0, 3).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#1b1411]/85">
                  <span className="w-4 h-4 rounded-full bg-[#33cc7a]/20 text-[#1b1411] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                  <span className="line-clamp-1">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Card Action Link */}
      <div className="p-5 sm:p-6 pt-0">
        <Link
          to={demo.route}
          className="m-btn-2 w-full !min-h-[2.85rem] !text-xs sm:!text-sm group-hover:!bg-[#33cc7a] group-hover:!text-[#1b1411] transition-colors duration-300"
        >
          <span>{t.demos.openDemo}</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </Link>
      </div>
    </article>
  );
};
