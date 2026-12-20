import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const WhyChooseMe: React.FC = () => {
  const { lang } = useLanguage();

  const col1 = [
    {
      quote:
        lang === 'ta'
          ? '5 நாட்களில் எங்கள் உணவக இணையதளம் தயாரானது. இப்போது வாடிக்கையாளர்கள் நேரடியாக WhatsApp-ல் ஆர்டர் செய்கிறார்கள்.'
          : 'Launched in 5 days and we started getting direct WhatsApp table bookings the very first week.',
      author: 'Karthik R. · Spice Route'
    },
    {
      quote:
        lang === 'ta'
          ? 'மொபைலில் மிகவும் வேகமாகத் திறக்கிறது. எங்கள் வாடிக்கையாளர்கள் மெனுவை எளிதாகப் பார்க்கிறார்கள்.'
          : 'Super fast on mobile. Our customers check the digital menu and send orders without calling to ask prices.',
      author: 'Priya S. · BrewCraft Cafe'
    },
    {
      quote:
        lang === 'ta'
          ? 'Admin Panel மூலம் விலைகளை நாமே உடனே மாற்ற முடிவது மிகவும் பயனுள்ளதாக உள்ளது.'
          : 'Being able to update plan prices and details from the admin panel ourselves saves so much time.',
      author: 'Arjun M. · FitZone Gym'
    }
  ];

  const col2 = [
    {
      quote:
        lang === 'ta'
          ? 'மறைமுக கட்டணம் இல்லாத தெளிவான விலை மற்றும் சிறந்த வாடிக்கையாளர் சேவை.'
          : 'Clear upfront pricing with zero hidden fees. Everything promised was delivered on time.',
      author: 'Dr. Meenakshi · Care Clinic'
    },
    {
      quote:
        lang === 'ta'
          ? 'Google Maps இணைப்பால் புதிய வாடிக்கையாளர்கள் எங்கள் கடையை எளிதாகக் கண்டுபிடிக்கிறார்கள்.'
          : 'Since linking the new site to Google Maps, walk-in calls from nearby neighbourhoods doubled.',
      author: 'Senthil K. · FreshMart'
    },
    {
      quote:
        lang === 'ta'
          ? 'எளிய, அழகான மற்றும் தொழில்முறை வடிவமைப்பு. உள்ளூர் வணிகங்களுக்குச் சிறந்த தேர்வு.'
          : 'Clean, modern design that makes a local brand look like a national franchise on mobile.',
      author: 'Divya N. · Aura Salon'
    }
  ];

  const renderStars = () => (
    <p className="voices__stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.4l-4.2 2.4 1-4.6L1.3 6l4.7-.5z" />
        </svg>
      ))}
    </p>
  );

  return (
    <section id="voices" aria-labelledby="voices-title">
      <div className="voices__sheet m-band" aria-hidden="true" />
      <div className="voices__inner l-wrap">
        <h2 className="m-text-3 voices__title" id="voices-title">
          {lang === 'ta'
            ? 'உள்ளூர் வணிகங்களின் நம்பிக்கையைப் பெற்ற வடிவமைப்பு.'
            : 'Built for local founders. Loved by the customers who visit.'}
        </h2>

        <div className="voices__grid">
          <figure className="voices__expert">
            <div className="voices__photo">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=70"
                width="1200"
                height="1200"
                alt="Local business team reviewing website analytics and customer inquiries"
                loading="lazy"
                decoding="async"
              />
            </div>
            <blockquote className="voices__quote m-text-4">
              <p>
                {lang === 'ta'
                  ? '“ஒரு உள்ளூர் வணிகத்திற்குத் தேவையானது சிக்கலான பக்கங்கள் அல்ல — வாடிக்கையாளரை உடனே WhatsApp-ல் பேச வைக்கும் தெளிவான மொபைல் அனுபவமே.”'
                  : '“A local business doesn’t need bloated pages — it needs a fast mobile experience that turns a visitor into a WhatsApp conversation in seconds.”'}
              </p>
            </blockquote>
            <figcaption className="voices__who m-text-6">
              <span className="voices__badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2">
                  <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <p>
                Viswaas<br />
                <span>Founder, Wobbles WebStudio</span>
              </p>
            </figcaption>
          </figure>

          <div className="voices__cols">
            <ul className="voices__col">
              {col1.map((item, idx) => (
                <li key={idx} className="m-card">
                  {renderStars()}
                  <p className="m-text">{item.quote}</p>
                  <p className="m-text-6">{item.author}</p>
                </li>
              ))}
            </ul>
            <ul className="voices__col">
              {col2.map((item, idx) => (
                <li key={idx} className="m-card">
                  {renderStars()}
                  <p className="m-text">{item.quote}</p>
                  <p className="m-text-6">{item.author}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
