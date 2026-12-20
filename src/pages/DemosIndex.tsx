import React from 'react';
import { Sparkles } from 'lucide-react';
import { DemosSection } from '../components/DemosSection';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';

export const DemosIndex: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#faf5f0] text-[#1b1411]">
      {/* Dark Navy Hero Header matching Linea Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 bg-[#1f3954] text-[#faf5f0] relative overflow-hidden">
        <div className="l-wrap text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#33cc7a]/15 text-[#33cc7a] border border-[#33cc7a]/30 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'ta' ? 'நேரலை மாதிரி இணையதளங்கள்' : 'Live Working Demos'}</span>
          </span>
          <h1 className="m-text-2 text-[#faf5f0]">
            {lang === 'ta' ? '8 மாதிரி வணிக இணையதளங்களை பாருங்கள்' : 'Explore 8 Realistic Local Business Websites'}
          </h1>
          <p className="m-text-4 text-[#bacde0] max-w-2xl mx-auto">
            {lang === 'ta'
              ? 'மெனுக்கள், அப்பாயிண்ட்மென்ட் படிவங்கள், மொபைல் வடிவமைப்பு மற்றும் நேரடி வாட்ஸ்அப் ஆர்டர் ஒருங்கிணைப்புகளைக் காண கீழே உள்ள ஏதேனும் ஒரு மாதிரியைத் திறக்கவும்.'
              : 'Click into any demo below to see digital menus, appointment booking forms, mobile-first layouts, and direct WhatsApp order integrations in action.'}
          </p>
        </div>
      </section>

      <DemosSection />
      <ContactSection />
    </div>
  );
};
