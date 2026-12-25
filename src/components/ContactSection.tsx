import React, { useState, useEffect, FormEvent } from 'react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SiteSettingsService } from '../services/siteSettingsService';
import { PricingService } from '../services/pricingService';
import { PricingTier } from '../data/pricing';
import { useLanguage } from '../context/LanguageContext';

export const ContactSection: React.FC = () => {
  const { lang } = useLanguage();
  const [siteSettings, setSiteSettings] = useState(SiteSettingsService.getSettings());
  const [tiers, setTiers] = useState<PricingTier[]>(PricingService.getPricingTiers());

  useEffect(() => {
    const handleSettings = () => setSiteSettings(SiteSettingsService.getSettings());
    const handlePricing = () => setTiers(PricingService.getPricingTiers());
    window.addEventListener('site_settings_updated', handleSettings);
    window.addEventListener('pricing_updated', handlePricing);
    PricingService.fetchGlobalPricing();
    return () => {
      window.removeEventListener('site_settings_updated', handleSettings);
      window.removeEventListener('pricing_updated', handlePricing);
    };
  }, []);

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Business Plan (All Features) (₹14,999)');
  const [requirements, setRequirements] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (tiers.length > 0) {
      const popular = tiers.find((t) => t.popular) || tiers[0];
      setSelectedPlan(`${popular.name} (${popular.price})`);
    }
  }, [tiers]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setStatus(lang === 'ta' ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.' : 'Please enter your name to open WhatsApp.');
      return;
    }

    const message = [
      `Hello ${siteSettings.brand.developer || 'Viswaas'},`,
      '',
      '*Website Quotation Request*',
      `• Name: ${name.trim()}`,
      `• Business: ${businessName.trim() || 'Local Business'}`,
      `• Interested Plan: ${selectedPlan}`,
      `• Requirements: ${requirements.trim() || 'Mobile-first website with WhatsApp integration'}`,
      '',
      'Please share the quotation and timeline.'
    ].join('\n');

    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');

    setStatus(
      lang === 'ta'
        ? 'WhatsApp திறக்கப்பட்டது! உங்கள் Quotation செய்தி அனுப்பத் தயாராக உள்ளது.'
        : 'Opening WhatsApp with your pre-filled quotation request!'
    );
  };

  const phoneDisplay = siteSettings.contact.phoneDisplay || siteConfig.contact.phoneDisplay;
  const emailDisplay = siteSettings.contact.email || siteConfig.contact.email;

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="contact__sheet m-band-2" aria-hidden="true" />
      <div className="contact__inner l-wrap">
        <div className="contact__info">
          <h2 className="m-text-3" id="contact-title">
            {lang === 'ta' ? 'உடனடி Quotation பெறுங்கள்.' : 'Get your quotation directly on WhatsApp.'}
          </h2>
          <p className="m-text-4">
            {lang === 'ta'
              ? 'பக்கத்தில் உள்ள படிவத்தை நிரப்பினால் போதும் — உங்கள் விவரங்களுடன் நேரடியாக எங்கள் WhatsApp-க்கு செய்தி செல்லும்.'
              : 'Fill out the quick form and it writes directly to our WhatsApp — we reply in minutes with exact timeline and pricing.'}
          </p>

          <figure className="contact__photo">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=70"
              width="1600"
              height="1067"
              alt="Web design consultation and business planning"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <ul className="contact__ways">
            <li>
              <p className="m-text-6">WhatsApp</p>
              <a
                className="m-link m-text-5"
                href={getWhatsAppUrl('Hi Viswaas, I would like a website quotation.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {phoneDisplay}
              </a>
            </li>
            <li>
              <p className="m-text-6">Email</p>
              <a className="m-link m-text-5 break-all" href={`mailto:${emailDisplay}`}>
                {emailDisplay}
              </a>
            </li>
            <li>
              <p className="m-text-6">Location</p>
              <span className="m-text-5">{siteSettings.contact.location || siteConfig.contact.location}</span>
            </li>
          </ul>
        </div>

        <form className="contact__form" id="contact-form" onSubmit={handleSubmit} noValidate>
          <h3 className="m-text-5">
            {lang === 'ta' ? 'நேரடி WhatsApp Quotation' : 'Request Instant Quotation'}
          </h3>

          <div className="m-field">
            <label className="m-field__label" htmlFor="quote-name">
              {lang === 'ta' ? 'உங்கள் பெயர் *' : 'Your name *'}
            </label>
            <input
              className="m-field__input"
              id="quote-name"
              type="text"
              placeholder="e.g. Ramesh Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="m-field">
            <label className="m-field__label" htmlFor="quote-business">
              {lang === 'ta' ? 'வணிகம் / கடை பெயர்' : 'Business / Brand name'}
            </label>
            <input
              className="m-field__input"
              id="quote-business"
              type="text"
              placeholder="e.g. Annapoorna Cafe"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </div>

          <div className="m-field">
            <label className="m-field__label" htmlFor="quote-plan">
              {lang === 'ta' ? 'திட்டத்தைத் தேர்ந்தெடுக்கவும்' : 'Select Plan'}
            </label>
            <select
              className="m-field__input"
              id="quote-plan"
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
            >
              {tiers.map((tier) => (
                <option key={tier.id} value={`${tier.name} (${tier.price})`}>
                  {tier.name} — {tier.price}
                </option>
              ))}
            </select>
          </div>

          <div className="m-field">
            <label className="m-field__label" htmlFor="quote-message">
              {lang === 'ta' ? 'உங்கள் தேவைகள்' : 'What do you need?'}
            </label>
            <textarea
              className="m-field__input"
              id="quote-message"
              rows={3}
              placeholder="e.g. Digital menu, WhatsApp ordering, Google Maps..."
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
            />
          </div>

          <button className="m-btn w-full sm:w-auto" type="submit">
            <span className="m-btn__label">
              {lang === 'ta' ? 'WhatsApp-க்கு Quotation அனுப்பு' : 'Send Quotation to WhatsApp'}
            </span>
            <span className="m-btn__wave" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>

          {status && (
            <p className="text-sm font-medium text-[#1b1411] bg-[#33cc7a]/25 px-3.5 py-2 rounded-xl" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
