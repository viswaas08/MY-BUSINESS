import React, { CSSProperties } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ProcessSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="setup" aria-labelledby="setup-title">
      <div className="setup__sheet m-band" aria-hidden="true" />
      <div className="setup__inner l-wrap">
        <div className="setup__head">
          <h2 className="m-text-3" id="setup-title">
            {lang === 'ta' ? 'மூன்று படிகள், பின்னர் நேரடி.' : 'Three steps, then go live.'}
          </h2>
          <p className="m-text-4">
            {lang === 'ta'
              ? 'சிக்கலான தொழில்நுட்பம் இல்லை. உங்கள் வணிக விவரங்களை WhatsApp-ல் பகிருங்கள், நாங்கள் அனைத்தையும் அமைத்துத் தருவோம்.'
              : 'No complex briefings and no agency jargon. Share your business details on WhatsApp and watch your website go live in days.'}
          </p>
        </div>

        <ol className="setup__steps">
          <li className="setup__card" style={{ '--setup-i': '0' } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">1</p>
            <div className="setup__copy">
              <h3 className="m-text-5">
                {lang === 'ta' ? 'திட்டத்தைத் தேர்ந்தெடுத்து WhatsApp-ல் பேசுங்கள்' : 'Pick a plan & message on WhatsApp'}
              </h3>
              <p className="m-text-8">
                {lang === 'ta'
                  ? 'உங்கள் கடை பெயர், மெனு/சேவைகள் மற்றும் புகைப்படங்களை WhatsApp-ல் அனுப்புங்கள். உடனடி Quotation பெறுங்கள்.'
                  : 'Tap Get Quotation on any plan. Share your business name, photos, and menu or service list directly in one WhatsApp chat.'}
              </p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__check">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l2.5 2.5L16 9.5" />
                </svg>
                {lang === 'ta' ? 'வணிக விவரம் பெறப்பட்டது' : 'Business details shared'}
              </p>
              <p className="setup__check">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l2.5 2.5L16 9.5" />
                </svg>
                {lang === 'ta' ? 'உடனடி Quotation உறுதி' : 'Transparent quotation locked'}
              </p>
              <p className="setup__check">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l2.5 2.5L16 9.5" />
                </svg>
                {lang === 'ta' ? 'மொபைல்-முதல் வடிவமைப்பு தொடக்கம்' : 'Mobile-first build started'}
              </p>
            </div>
          </li>

          <li className="setup__card" style={{ '--setup-i': '1' } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">2</p>
            <div className="setup__copy">
              <h3 className="m-text-5">
                {lang === 'ta' ? 'உங்கள் போனில் நேரடி முன்னோட்டம்' : 'Preview live on your phone'}
              </h3>
              <p className="m-text-8">
                {lang === 'ta'
                  ? '3–5 நாட்களில் நேரடி லிங்க் அனுப்புவோம். உங்கள் போனிலேயே சரிபார்த்து மாற்றங்களைக் கூறலாம்.'
                  : 'Within days we send a live staging link. Test every button, menu item, and WhatsApp trigger directly on your own phone.'}
              </p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__option setup__option--on">
                <span>Mobile-first Preview</span>
                <span>Approved</span>
              </p>
              <p className="setup__option">
                <span>WhatsApp &amp; Maps Sync</span>
                <span>Active</span>
              </p>
            </div>
          </li>

          <li className="setup__card on-dark" style={{ '--setup-i': '2' } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">3</p>
            <div className="setup__copy">
              <h3 className="m-text-5">
                {lang === 'ta' ? 'Launch. Share. Grow.' : 'Launch. Share. Grow.'}
              </h3>
              <p className="m-text-8">
                {lang === 'ta'
                  ? 'உங்கள் .in / .com டொமைனில் தளம் வெளியாகும். Google Maps மற்றும் WhatsApp மூலம் வாடிக்கையாளர்களைப் பெறுங்கள்.'
                  : 'We connect your domain, set up Local SEO, and hand over your admin panel so you receive customer enquiries from day one.'}
              </p>
            </div>
            <div className="setup__ui" aria-hidden="true">
              <p className="m-caption">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">Your website is live on spiceroute.in!</span>
              </p>
              <p className="m-caption-2">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">First WhatsApp order just arrived.</span>
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
};
