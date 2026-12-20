import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../config/siteConfig';

export const StartSection: React.FC = () => {
  const { lang } = useLanguage();
  const quotationUrl = getWhatsAppUrl(
    'Hi Viswaas, I am ready to launch a website for my business. Please send me a quotation!'
  );

  return (
    <section className="on-dark" id="start" aria-labelledby="start-title">
      <div className="start__sheet m-band-4" aria-hidden="true" />
      <div className="start__inner l-wrap">
        <div className="start__window">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=70"
            width="1600"
            height="1067"
            alt="Warm local restaurant interior welcoming customers"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="start__copy">
          <h2 className="m-text-3" id="start-title">
            {lang === 'ta'
              ? 'உங்கள் அடுத்த வாடிக்கையாளர் இப்போது தேடுகிறார்.'
              : 'Your next customer is searching right now.'}
          </h2>
          <p className="m-text-4">
            {lang === 'ta'
              ? 'மொபைல்-முதல் வடிவமைப்பு, நேரடி WhatsApp மற்றும் Google Maps இணைப்புடன் சில நாட்களில் தொடங்கலாம்.'
              : 'Mobile-first design, direct WhatsApp orders, and Google Maps setup — ready in days.'}
          </p>
          <div className="start__actions">
            <a
              className="m-btn"
              href={quotationUrl}
              target="_blank"
              rel="noopener noreferrer"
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
            <a className="m-link m-text-6" href="#contact">
              {lang === 'ta' ? 'விவரங்களை நிரப்புக' : 'Customize your quote'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
