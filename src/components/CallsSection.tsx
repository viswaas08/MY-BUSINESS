import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../config/siteConfig';

export const CallsSection: React.FC = () => {
  const { lang } = useLanguage();

  const quotationUrl = getWhatsAppUrl(
    'Hi Viswaas, I want a mobile-first business website with WhatsApp integration. Please share a quotation.'
  );

  const items = lang === 'ta'
    ? [
        {
          title: 'மொபைல்-முதல் வேகமான வடிவமைப்பு',
          desc: '90% உள்ளூர் வாடிக்கையாளர்கள் போனிலேயே தேடுகிறார்கள். உங்கள் தளம் எந்த 4G நெட்வொர்க்கிலும் நொடியில் திறக்கும்.'
        },
        {
          title: 'நேரடி WhatsApp ஆர்டர் & Quotation',
          desc: 'வாடிக்கையாளர்கள் பொத்தானை அழுத்தியவுடன் அனைத்து விவரங்களுடன் உங்கள் WhatsApp எண்ணிற்கு செய்தி வரும்.'
        },
        {
          title: 'டிஜிட்டல் மெனு & சேவைப் பட்டியல்',
          desc: 'வகைகள், படங்கள் மற்றும் விலைகளுடன் கூடிய தெளிவான மெனு அல்லது சேவைப் பட்டியலை Admin Panel மூலம் நீங்களே மாற்றலாம்.'
        },
        {
          title: 'Google Maps & Local SEO அமைப்பு',
          desc: 'உங்கள் கடை இருப்பிடம், திறந்திருக்கும் நேரம் மற்றும் Google Business Profile-உடன் இணைந்து அதிக வாடிக்கையாளர்களைப் பெறுங்கள்.'
        },
        {
          title: '100% உங்கள் உரிமை & Admin கட்டுப்பாடு',
          desc: 'மறைமுக கட்டணங்கள் இல்லை. உங்கள் டொமைன், உங்கள் கோடுகள், உங்கள் Admin Panel மூலம் விலைகள் மற்றும் விவரங்களை எப்போது வேண்டுமானாலும் மாற்றலாம்.'
        }
      ]
    : [
        {
          title: 'Mobile-first speed, built for 4G',
          desc: 'Most local customers visit from their phones. Every page loads in under a second with zero clutter or heavy bloat.'
        },
        {
          title: 'One-tap WhatsApp quotations & orders',
          desc: 'Visitors tap a button and send a pre-filled inquiry or order directly to your WhatsApp — no complicated login barriers.'
        },
        {
          title: 'Interactive menus & service catalogs',
          desc: 'Showcase dishes, services, and packages clearly with categories, prices, and high-contrast readability.'
        },
        {
          title: 'Google Maps & Local SEO ready',
          desc: 'Structured metadata, instant directions link, and mobile-optimized layout help nearby customers find and trust you.'
        },
        {
          title: 'Full ownership & live Admin control',
          desc: 'You own your domain and data. Update prices, plans, and business details anytime from your private admin dashboard.'
        }
      ];

  return (
    <section className="on-dark" id="calls" aria-labelledby="calls-title">
      <div className="calls__sheet m-band-3" aria-hidden="true" />
      <div className="calls__inner l-wrap">
        <div className="calls__head">
          <h2 className="m-text-3" id="calls-title">
            {lang === 'ta' ? 'வாடிக்கையாளர்களைக் கொண்டு வரும் தளம்.' : 'Websites that feel effortless.'}
          </h2>
          <div className="calls__head-copy">
            <p className="m-text-4 calls__lead">
              {lang === 'ta'
                ? 'சிக்கலான தொழில்நுட்பம் தேவையில்லை. வாடிக்கையாளர்கள் எளிதாகப் பார்க்கவும், உடனே WhatsApp-ல் உங்களுடன் பேசவும் உருவாக்கப்பட்டது.'
                : 'Your website should bring customers, not stress. Every visitor sees what you offer clearly and reaches you in one tap.'}
            </p>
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
          </div>
        </div>

        <div className="calls__grid">
          <ul className="calls__list">
            {items.map((item, idx) => (
              <li key={idx} className="calls__item">
                <h3 className="m-text-5">{item.title}</h3>
                <p className="m-text-8">{item.desc}</p>
              </li>
            ))}
          </ul>

          <div className="calls__aside">
            <div className="calls__sticky">
              <div className="calls__device">
                <figure className="phone" aria-label="Example of a live business inquiry on WhatsApp">
                  <div className="phone__screen">
                    <div className="phone__top">
                      <p className="phone__who">Spice Route Kitchen</p>
                      <p className="phone__state">
                        <span className="phone__dot" aria-hidden="true" />
                        Live on Mobile · 0.6s load
                      </p>
                      <span className="phone__end" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </div>

                    <p className="phone__number">spiceroute.in · Open Today</p>

                    <ol className="phone__log">
                      <li className="phone__msg">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">
                            Hi! Looking at your Business Plan (₹14,999). Can we add our full menu?
                          </span>
                        </p>
                      </li>

                      <li className="phone__msg phone__msg--you">
                        <p className="m-caption-2">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">
                            Yes! Interactive menu, WhatsApp ordering & Google Maps included.
                          </span>
                        </p>
                        <p className="phone__note">Delivered in 5–7 days · Mobile-first</p>
                      </li>

                      <li className="phone__cue">Client shares logo & menu items</li>

                      <li className="phone__msg">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">
                            Awesome, let&apos;s launch this week!
                          </span>
                        </p>
                      </li>
                    </ol>

                    <p className="phone__saved">
                      Direct WhatsApp Quotation Connected
                    </p>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
