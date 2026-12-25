import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, RotateCcw, Sparkles, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PricingService } from '../services/pricingService';
import { PricingTier } from '../data/pricing';
import { demosData } from '../data/demos';
import { MaintenancePlan } from '../types/agency';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../config/siteConfig';

export const PricingSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [tiers, setTiers] = useState<PricingTier[]>(PricingService.getPricingTiers());
  const [monthlyPlans, setMonthlyPlans] = useState<MaintenancePlan[]>(PricingService.getMaintenancePlans());

  useEffect(() => {
    const handleUpdate = () => {
      setTiers(PricingService.getPricingTiers());
      setMonthlyPlans(PricingService.getMaintenancePlans());
    };
    window.addEventListener('pricing_updated', handleUpdate);
    PricingService.fetchGlobalPricing();
    return () => window.removeEventListener('pricing_updated', handleUpdate);
  }, []);

  const buildPlanWhatsAppUrl = (pkg: PricingTier) => {
    const msg =
      pkg.whatsappMessage ||
      `Hello Viswaas,\n\nI would like to get a quotation for the *${pkg.name}* (${pkg.price}) package.\n- Delivery: ${pkg.delivery}\n\nPlease share the next steps to get started.`;
    return getWhatsAppUrl(msg);
  };

  const buildMonthlyWhatsAppUrl = (plan: MaintenancePlan) => {
    const msg = `Hello Viswaas,\n\nI would like to get a quotation / subscribe to the *${plan.name}* (${plan.price}) monthly maintenance plan for my website.`;
    return getWhatsAppUrl(msg);
  };

  const mainTiers = tiers.filter((t) => t.id !== 'custom-build' && t.id !== 'custom').slice(0, 3);
  const customTier = tiers.find((t) => t.id === 'custom-build' || t.id === 'custom') || tiers[tiers.length - 1];

  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="pricing__sheet m-band-2" aria-hidden="true" />
      <div className="l-wrap space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1b1411] text-[#faf5f0]">
              <Sparkles className="w-3.5 h-3.5 text-[#33cc7a]" />
              <span>{t.pricing.badge}</span>
            </span>
            <h2 className="m-text-3 text-[#1b1411]" id="pricing-title">
              {t.pricing.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="m-text-4 text-[#66574f]">{t.pricing.subtitle}</p>
          </div>
        </div>

        {/* 1. TOP SECTION: THE 3 CORE PLAN TILES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {mainTiers.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            return (
              <div
                key={pkg.id}
                className={`relative p-6 sm:p-8 flex flex-col justify-between ${
                  isPopular ? 'pricing__card pricing__card--popular md:-translate-y-2' : 'pricing__card'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-6 px-4 py-1 rounded-full bg-[#33cc7a] text-[#1b1411] text-[11px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.pricing.mostPopular}</span>
                  </div>
                )}

                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-2 pt-1">
                    <h3 className={`m-text-5 ${isPopular ? 'text-[#faf5f0]' : 'text-[#1b1411]'}`}>
                      {pkg.name}
                    </h3>
                    {pkg.badge && (
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          isPopular
                            ? 'bg-white/10 text-[#33cc7a] border border-white/15'
                            : 'bg-[#eee5dc] text-[#1b1411]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-bold tracking-tight">
                        {pkg.price}
                      </span>
                      <span
                        className={`text-xs ${
                          isPopular ? 'text-[#b8aba3]' : 'text-[#66574f]'
                        }`}
                      >
                        {t.pricing.startingPriceLabel}
                      </span>
                    </div>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isPopular ? 'text-[#b8aba3]' : 'text-[#66574f]'
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                  </div>

                  {pkg.idealFor && pkg.idealFor.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pkg.idealFor.map((item, idx) => (
                        <span
                          key={idx}
                          className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium ${
                            isPopular
                              ? 'bg-white/10 text-[#faf5f0]'
                              : 'bg-[#eee5dc] text-[#1b1411]'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    className={`grid grid-cols-2 gap-2 text-xs py-3 border-y ${
                      isPopular ? 'border-white/15 text-[#faf5f0]' : 'border-[#1b1411]/10 text-[#1b1411]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <Clock className="w-3.5 h-3.5 text-[#33cc7a] shrink-0" />
                      <span className="truncate">{pkg.delivery}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <RotateCcw className="w-3.5 h-3.5 text-[#33cc7a] shrink-0" />
                      <span className="truncate">{pkg.revisions}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className={`flex items-start gap-2.5 text-sm ${
                          isPopular ? 'text-[#faf5f0]/90' : 'text-[#1b1411]/85'
                        }`}
                      >
                        <Check className="w-4 h-4 text-[#33cc7a] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct WhatsApp Quotation Actions */}
                <div className="pt-6 mt-6 border-t border-current/10 space-y-3">
                  <a
                    href={buildPlanWhatsAppUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={isPopular ? 'm-btn w-full' : 'm-btn-2 w-full'}
                  >
                    <span className="m-btn__label">
                      {lang === 'ta' ? 'WhatsApp Quotation பெறுக' : 'Get Quotation'}
                    </span>
                    <span className="m-btn__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </a>

                  {(() => {
                    const demoId = pkg.recommendedDemoId || (pkg.id === 'static-landing' ? 'shop' : pkg.id === 'business' ? 'restaurant' : 'gym');
                    const matchedDemo = demosData.find((d) => d.id === demoId);
                    return (
                      <Link
                        to={`/demos/${demoId}`}
                        className={`demo-pill-fluid inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full text-xs font-bold border transition ${
                          isPopular
                            ? 'bg-white/10 border-white/20 text-[#33cc7a] hover:bg-white/20'
                            : 'bg-[#eee5dc] border-[#1b1411]/10 text-[#1b1411] hover:bg-[#33cc7a] hover:border-[#33cc7a]'
                        }`}
                      >
                        <span>
                          {lang === 'ta'
                            ? `நேரலை மாதிரி: ${matchedDemo?.businessName || 'Demo'}`
                            : `Live Demo: ${matchedDemo?.businessName || 'Preview'}`}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    );
                  })()}
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. SEPARATE DEDICATED TILE: CUSTOM BUILD */}
        {customTier && (
          <div className="rounded-[var(--radius-2)] bg-[#1f3954] text-[#faf5f0] p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-[#33cc7a] text-[#1b1411]">
                  {customTier.badge || 'Bespoke Architecture'}
                </span>
                <span className="text-xs text-[#bacde0]">Tailored Systems</span>
              </div>

              <h3 className="m-text-3 text-[#faf5f0]">{customTier.name}</h3>

              <p className="m-text-4 text-[#bacde0] max-w-2xl">{customTier.tagline}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {customTier.features.slice(0, 6).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-[#faf5f0]/90">
                    <Check className="w-4 h-4 text-[#33cc7a] mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#1b1411] p-6 sm:p-8 space-y-5 text-center">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#b8aba3]">
                  Bespoke Scope & Timeline
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-[#faf5f0] mt-1">
                  {customTier.price}
                </div>
                <p className="text-xs text-[#b8aba3] mt-2">
                  Milestone roadmap • Direct WhatsApp & phone consultation • Custom integrations
                </p>
              </div>

              <a
                href={buildPlanWhatsAppUrl(customTier)}
                target="_blank"
                rel="noopener noreferrer"
                className="m-btn w-full"
              >
                <span className="m-btn__label">
                  {lang === 'ta' ? 'தனிப்பயன் Quotation பெறுக' : 'Get Custom Quotation'}
                </span>
                <span className="m-btn__wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </a>

              <Link
                to={`/demos/${customTier.recommendedDemoId || 'clinic'}`}
                className="demo-pill-fluid inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-full bg-white/10 border border-white/20 text-[#33cc7a] hover:bg-white/20 text-xs font-bold transition"
              >
                <span>{lang === 'ta' ? 'நேரலை மாதிரி: CarePoint Clinic' : 'Live Demo: CarePoint Clinic'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* 3. TWO MONTHLY CARE SERVICE TILES BELOW (₹500 & ₹1,000) */}
        <div className="space-y-8 pt-2">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#faf5f0] text-[#1b1411] border border-[#1b1411]/10">
              Monthly Care & Updates
            </span>
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1b1411]">
              {lang === 'ta' ? 'மாதாந்திர பராமரிப்பு திட்டங்கள்' : 'Monthly Website Care Plans'}
            </h3>
            <p className="text-sm text-[#66574f]">
              {lang === 'ta'
                ? 'மாதாந்திர ஆய்வு அல்லது தினசரி உடனடி மெனு & விலை மாற்றங்களுக்குத் தேர்ந்தெடுக்கவும்.'
                : 'Choose monthly health monitoring or instant everyday updates for menus, offers, and prices.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {monthlyPlans.map((plan) => {
              const isEveryday = plan.numericMonthlyPrice >= 1000 || plan.id === 'instant-everyday';
              return (
                <div
                  key={plan.id}
                  className={`relative p-6 sm:p-8 flex flex-col justify-between ${
                    isEveryday ? 'pricing__card pricing__card--popular' : 'pricing__card'
                  }`}
                >
                  {isEveryday && plan.badge && (
                    <div className="absolute -top-3 left-6 px-3.5 py-1 rounded-full bg-[#33cc7a] text-[#1b1411] text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {plan.badge}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <h4 className={`m-text-5 ${isEveryday ? 'text-[#faf5f0]' : 'text-[#1b1411]'}`}>
                        {plan.name}
                      </h4>
                      <p className={`text-sm mt-1.5 ${isEveryday ? 'text-[#b8aba3]' : 'text-[#66574f]'}`}>
                        {plan.tagline}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-2 pb-3 border-b border-current/10">
                      <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                      <span className={`text-xs ${isEveryday ? 'text-[#b8aba3]' : 'text-[#66574f]'}`}>
                        billed monthly
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {plan.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className={`flex items-start gap-2.5 text-sm ${
                            isEveryday ? 'text-[#faf5f0]/90' : 'text-[#1b1411]/85'
                          }`}
                        >
                          <Check className="w-4 h-4 text-[#33cc7a] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-current/10">
                    <a
                      href={buildMonthlyWhatsAppUrl(plan)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={isEveryday ? 'm-btn w-full' : 'm-btn-2 w-full'}
                    >
                      <span className="m-btn__label">
                        {lang === 'ta' ? `${plan.price} Quotation பெறுக` : `Get ${plan.price} Quotation`}
                      </span>
                      <span className="m-btn__wave" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Notice */}
        <div className="max-w-3xl mx-auto rounded-[var(--radius-2)] bg-[#faf5f0] border border-[#1b1411]/10 p-6 sm:p-8 space-y-2.5">
          <div className="flex items-center gap-2 font-bold text-[#1b1411] text-base">
            <ShieldCheck className="w-5 h-5 text-[#33cc7a] shrink-0" />
            <span>{t.pricing.noticeTitle}</span>
          </div>
          <p className="text-sm text-[#66574f] leading-relaxed">{t.pricing.noticeDesc}</p>
          <p className="text-xs text-[#66574f] leading-relaxed border-t border-[#1b1411]/10 pt-2.5">
            <strong>Domain &amp; Hosting:</strong> {t.pricing.domainNote}
          </p>
        </div>
      </div>
    </section>
  );
};
