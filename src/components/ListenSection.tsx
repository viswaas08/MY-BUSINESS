import React, { CSSProperties } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ListenSection: React.FC = () => {
  const { lang } = useLanguage();
  const waveHeights = [0.32, 0.5, 0.74, 0.58, 0.9, 0.66, 0.42, 0.3, 0.54, 0.82, 1, 0.7, 0.46, 0.36, 0.6, 0.86, 0.64, 0.4, 0.28, 0.48, 0.72, 0.94, 0.62, 0.38];

  return (
    <section id="listen" aria-labelledby="listen-title">
      <div className="listen__sheet m-band" aria-hidden="true" />
      <div className="listen__head l-wrap">
        <h2 className="m-text-3 listen__title" id="listen-title">
          {lang === 'ta'
            ? 'தேடும் வாடிக்கையாளர், நேரடி ஆர்டராக மாறுகிறார்.'
            : 'Nothing lost between a search and a sale.'}
        </h2>
        <p className="m-text-4 listen__lead">
          {lang === 'ta'
            ? 'குழப்பமான PDF மெனுக்கள் இல்லை, மெதுவான பக்கங்கள் இல்லை. அருகிலுள்ள வாடிக்கையாளர்கள் உங்கள் சேவைகளைப் பார்த்து உடனே WhatsApp-ல் தொடர்பு கொள்ளும் வகையில் உருவாக்கப்பட்டது.'
            : 'No clunky PDFs, no slow pages, no lost enquiries. Wobbles WebStudio builds mobile-first websites so nearby customers find you on Google and message you on WhatsApp in one tap.'}
        </p>
      </div>

      <div className="listen__hold">
        <div className="listen__stage l-wrap">
          <div className="listen__panels">
            <div className="listen__panel listen__panel--voice">
              <p className="m-text-6 listen__label">
                {lang === 'ta' ? 'அவர்கள் தேடுகிறார்கள்' : 'They search nearby'}
              </p>
              <div className="listen__wave" aria-hidden="true">
                {waveHeights.map((h, i) => (
                  <i key={i} style={{ '--h': String(h) } as CSSProperties} />
                ))}
              </div>
            </div>

            <div className="listen__panel listen__panel--read">
              <p className="m-text-6 listen__label">
                {lang === 'ta' ? 'நீங்கள் பெறுகிறீர்கள்' : 'You get on WhatsApp'}
              </p>
              <div className="listen__rows">
                <div>
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">
                      {lang === 'ta'
                        ? 'வணக்கம்! இன்று மாலை 7 மணிக்கு 4 பேருக்கு டேபிள் உள்ளதா?'
                        : 'Hi! Do you have a table for 4 tonight at 7 PM?'}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">
                      {lang === 'ta'
                        ? '2 சிக்கன் பிரியாணி & 1 பன்னீர் டிக்கா — டெலிவரி வேண்டும்.'
                        : 'Order: 2 Special Meals & 1 Filter Coffee — Pick-up at 1 PM.'}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">
                      {lang === 'ta'
                        ? 'Google Maps-ல் பார்த்தேன், புதிய கிளை எங்கே உள்ளது?'
                        : 'Found you on Google Maps — sending quotation request!'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
