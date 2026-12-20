import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SiteSettingsService } from '../services/siteSettingsService';
import { getWhatsAppUrl } from '../config/siteConfig';

export const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const [heroSettings, setHeroSettings] = useState(SiteSettingsService.getSettings().hero);

  useEffect(() => {
    const handleUpdate = () => {
      setHeroSettings(SiteSettingsService.getSettings().hero);
    };
    window.addEventListener('site_settings_updated', handleUpdate);
    return () => window.removeEventListener('site_settings_updated', handleUpdate);
  }, []);

  const quotationUrl = getWhatsAppUrl(
    'Hi Viswaas, I would like to get a quotation for building a mobile-first website for my business.'
  );

  const headline =
    lang === 'ta'
      ? 'உங்கள் வணிகம், வாடிக்கையாளர் கையில்.'
      : heroSettings.headlinePart1 && heroSettings.headlinePart2
        ? `${heroSettings.headlinePart1} ${heroSettings.headlinePart2}`
        : 'Every local visit, turned into a customer.';

  const lead =
    lang === 'ta'
      ? 'உணவகங்கள், கஃபேக்கள் மற்றும் உள்ளூர் வணிகங்களுக்கான நவீன, மொபைல்-முதல் இணையதளங்கள் — நேரடி WhatsApp ஆர்டர்கள் மற்றும் Google Maps உடன்.'
      : heroSettings.supporting ||
        'Wobbles WebStudio turns your business profile into a fast, mobile-first website with instant WhatsApp quotations, digital menus, and Google Maps discovery.';

  return (
    <section className="on-dark" id="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=75"
          width="1600"
          height="1200"
          alt="Local business owner checking customer orders and inquiries on a smartphone"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__talk" aria-hidden="true">
        <div className="hero__draw">
          <svg className="hero__lines">
            <ellipse className="hero__arc hero__arc--a" pathLength="1" />
            <ellipse className="hero__arc hero__arc--b" pathLength="1" />
            <ellipse className="hero__flow hero__flow--a" pathLength="1" />
            <ellipse className="hero__flow hero__flow--b" pathLength="1" />
          </svg>

          <div className="hero__chip hero__chip--1">
            <p className="m-caption">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">
                {lang === 'ta' ? 'என் கடைக்கு இணையதளம் வேண்டுமா?' : 'Need a website with WhatsApp orders?'}
              </span>
            </p>
          </div>

          <div className="hero__chip hero__chip--2">
            <p className="m-caption">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">
                {lang === 'ta' ? '5 நாட்களில் மொபைல்-முதல் தளம் தயார்.' : 'Live on mobile in 5 days.'}
              </span>
            </p>
          </div>

          <div className="hero__chip hero__chip--3">
            <p className="m-caption-2">
              <span className="m-caption__wave">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-caption__text">
                {lang === 'ta' ? 'சூப்பர்! உடனே Quotation அனுப்புங்கள்.' : 'Perfect. Sending my details on WhatsApp!'}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="hero__copy l-wrap">
        <div className="hero__intro">
          <h1 className="m-text-2 hero__title" id="hero-title">
            {headline}
          </h1>

          <div className="hero__lower">
            <p className="m-text-4 hero__lead">{lead}</p>

            <ul className="hero__proof m-text-6">
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path className="hero__star" d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" />
                </svg>
                {lang === 'ta' ? '4.9 வாடிக்கையாளர் மதிப்பீடு' : '4.9 client rating'}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path className="hero__tick" d="M3 8.5l3 3 7-7" />
                </svg>
                {lang === 'ta' ? '100% மொபைல்-முதல்' : '100% Mobile-first'}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path className="hero__tick" d="M3 8.5l3 3 7-7" />
                </svg>
                {lang === 'ta' ? 'நேரடி WhatsApp' : 'Direct WhatsApp leads'}
              </li>
            </ul>

            <div className="hero__actions">
              <a
                className="m-btn"
                href={quotationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="m-btn__label">
                  {lang === 'ta' ? 'WhatsApp-ல் Quotation பெறுக' : 'Get Quotation'}
                </span>
                <span className="m-btn__wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </a>

              <a className="m-link m-text-6" href="#pricing">
                {lang === 'ta' ? 'விலை திட்டங்களைப் பார்க்க' : 'See pricing plans'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
