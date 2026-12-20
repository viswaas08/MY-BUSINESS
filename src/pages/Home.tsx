import React from 'react';
import { Hero } from '../components/Hero';
import { ListenSection } from '../components/ListenSection';
import { CallsSection } from '../components/CallsSection';
import { PricingSection } from '../components/PricingSection';
import { ProcessSection } from '../components/ProcessSection';
import { DemosSection } from '../components/DemosSection';
import { WhyChooseMe } from '../components/WhyChooseMe';
import { FAQSection } from '../components/FAQSection';
import { StartSection } from '../components/StartSection';
import { ContactSection } from '../components/ContactSection';

export const Home: React.FC = () => {
  return (
    <main id="main">
      <Hero />
      <ListenSection />
      <CallsSection />
      <PricingSection />
      <ProcessSection />
      <div className="hidden md:block bg-[#faf5f0] text-[#1b1411]">
        <DemosSection />
      </div>
      <WhyChooseMe />
      <FAQSection />
      <StartSection />
      <ContactSection />
    </main>
  );
};
