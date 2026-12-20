import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../config/siteConfig';

export const FAQSection: React.FC = () => {
  const { lang } = useLanguage();

  const faqs = lang === 'ta'
    ? [
        {
          q: 'இணையதளம் உருவாக்க எத்தனை நாட்கள் ஆகும்?',
          a: 'Static / Landing Page 2–3 நாட்களிலும், Business Plan 5–7 நாட்களிலும், Enterprise Web App 10–14 நாட்களிலும் முழுமையாகத் தயாராகிவிடும்.'
        },
        {
          q: 'Quotation பெறுவது எப்படி?',
          a: 'எந்தவொரு திட்டத்திலும் உள்ள "Get Quotation" பொத்தானை அழுத்தினால் போதும் — நேரடியாக உங்கள் விவரங்களுடன் எங்கள் WhatsApp திறக்கும்.'
        },
        {
          q: 'டொமைன் மற்றும் ஹோஸ்டிங் யார் பெயரில் இருக்கும்?',
          a: '100% உங்கள் பெயரிலேயே இருக்கும். உங்களுக்கு முழு உரிமை மற்றும் Admin கட்டுப்பாடு வழங்கப்படும்.'
        },
        {
          q: 'பிறகு விலைகள் அல்லது மெனுவை மாற்ற முடியுமா?',
          a: 'ஆம்! Admin Panel மூலம் நீங்களே மாற்றலாம், அல்லது ₹500 / ₹1,000 மாதாந்திர பராமரிப்பு திட்டத்தின் மூலம் எங்களிடம் கூறினால் உடனே மாற்றித் தருவோம்.'
        },
        {
          q: 'கட்டண முறை எப்படி?',
          a: 'திட்டம் தொடங்கும் போது 50% முன்பணம், தளம் முழுமையாகத் தயாராகி நீங்கள் சரிபார்த்த பிறகு மீதி 50% செலுத்தினால் போதும்.'
        }
      ]
    : [
        {
          q: 'How quickly will my website be ready?',
          a: 'Static Web Pages launch in 2–3 days, Business Plans (All Features) in 5–7 days, and Enterprise Level Plans in 10–14 days.'
        },
        {
          q: 'How do I get an exact quotation?',
          a: 'Simply tap any "Get Quotation" button or fill out the quick quotation form below — it writes directly to our WhatsApp so we can reply immediately.'
        },
        {
          q: 'Do I own my domain and website code?',
          a: 'Yes, 100%. Your domain is registered in your name, and you receive full ownership and admin control with zero lock-in.'
        },
        {
          q: 'Can I update prices and details later?',
          a: 'Yes! You can edit plan prices and site details anytime via your Admin Panel, or choose our ₹500/mo or ₹1,000/mo care plans for hands-free updates.'
        },
        {
          q: 'What is the payment schedule?',
          a: '50% advance to start design & development, and the remaining 50% only after you review the live preview and approve the launch.'
        }
      ];

  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="faq__sheet m-band" aria-hidden="true" />
      <div className="faq__inner l-wrap">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title">
            {lang === 'ta' ? 'கேள்விகள், தெளிவான பதில்கள்.' : 'Questions, answered plainly.'}
          </h2>
          <p className="m-text-8">
            {lang === 'ta' ? 'மேலும் சந்தேகங்கள் உள்ளதா? ' : 'Still wondering about something? '}
            <a
              className="m-link"
              href={getWhatsAppUrl('Hi Viswaas, I have a question about building a website for my business.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              {lang === 'ta' ? 'நேரடியாக WhatsApp செய்யுங்கள்' : 'Send a WhatsApp note'}
            </a>
            {lang === 'ta' ? ' — உடனே பதிலளிப்போம்.' : ' — we reply within minutes.'}
          </p>
          <div className="pt-2">
            <a
              className="m-btn"
              href={getWhatsAppUrl('Hi Viswaas, I need help choosing the right website plan for my business.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="m-btn__label">
                {lang === 'ta' ? 'WhatsApp-ல் உதவி பெறுக' : 'Ask on WhatsApp'}
              </span>
              <span className="m-btn__wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </a>
          </div>
        </div>

        <div className="faq__list">
          {faqs.map((item, idx) => (
            <details key={idx} className="faq__item">
              <summary className="m-text-5">
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
