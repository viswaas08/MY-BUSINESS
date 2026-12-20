import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { ClientInquiryModal } from './ClientInquiryModal';
import { getWhatsAppUrl } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useBrandCustomizer } from '../context/BrandCustomizerContext';

interface DemoFloatingCTAProps {
  businessName: string;
  businessType: string;
  recommendedPackage?: string;
}

export const DemoFloatingCTA: React.FC<DemoFloatingCTAProps> = ({
  businessName,
  businessType,
  recommendedPackage = 'Business (₹9,999)',
}) => {
  const { t } = useLanguage();
  const { getBrandName } = useBrandCustomizer();
  const [modalOpen, setModalOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const effectiveBusinessName = getBrandName(businessName);

  const directWhatsApp = () => {
    const url = getWhatsAppUrl(
      `Hi Viswaas, I was reviewing the "${effectiveBusinessName}" (${businessType}) demo website on Wobbles WebStudio and I want a similar website for my business.`
    );
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating Bottom Conversion Bar */}
      <div className="fixed bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 z-40 max-w-4xl mx-auto">
        {isCollapsed ? (
          <div className="flex justify-end animate-scaleIn">
            <button
              onClick={() => setIsCollapsed(false)}
              className="demo-pill-fluid px-4 py-2.5 rounded-full bg-[#1b1411]/95 text-[#faf5f0] border border-[#faf5f0]/15 shadow-2xl backdrop-blur-md text-xs font-semibold flex items-center gap-2 hover:bg-[#2e241f] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#33cc7a]" />
              <span>Get Website like {effectiveBusinessName}</span>
              <ChevronUp className="w-3.5 h-3.5 text-[#b8aba3]" />
            </button>
          </div>
        ) : (
          <div className="bg-[#1b1411]/95 text-[#faf5f0] backdrop-blur-md border border-[#faf5f0]/15 shadow-2xl rounded-full sm:rounded-full rounded-2xl p-2.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 animate-fadeIn">
            {/* Top/Left notice & back link */}
            <div className="flex items-center justify-between sm:justify-start gap-2.5 w-full sm:w-auto">
              <div className="flex items-center gap-2.5 truncate">
                <Link
                  to="/demos"
                  className="demo-pill-fluid inline-flex items-center gap-1.5 text-xs text-[#faf5f0]/85 hover:text-[#faf5f0] px-3 py-1.5 rounded-full bg-[#2e241f] hover:bg-white/15 shrink-0 font-medium"
                  title="Return to Demo Showroom"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">{t.floating.allDemos}</span>
                </Link>
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2 h-2 rounded-full bg-[#33cc7a] animate-ping shrink-0" />
                  <div className="text-xs sm:text-sm font-medium truncate">
                    <span className="text-[#faf5f0] font-semibold truncate">{effectiveBusinessName}</span>
                    <span className="hidden md:inline text-[#b8aba3] ml-1.5">• {t.floating.question}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsCollapsed(true)}
                className="sm:hidden p-1.5 rounded-full text-[#b8aba3] hover:text-[#faf5f0] cursor-pointer"
                title="Minimize bar"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Actions row */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={directWhatsApp}
                className="demo-pill-fluid flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#2e241f] hover:bg-white/15 border border-[#faf5f0]/15 text-[#faf5f0] text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#33cc7a]" />
                <span>{t.floating.whatsapp}</span>
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="demo-pill-fluid flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#33cc7a] hover:brightness-105 text-[#1b1411] text-xs sm:text-sm font-bold shadow-lg shadow-[#33cc7a]/20 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.floating.getWebsite}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <ClientInquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultBusinessType={businessType}
        defaultPackage={recommendedPackage}
      />
    </>
  );
};
