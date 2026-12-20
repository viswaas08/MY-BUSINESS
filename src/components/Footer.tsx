import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import { SiteSettingsService } from '../services/siteSettingsService';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const [siteSettings, setSiteSettings] = useState(SiteSettingsService.getSettings());

  useEffect(() => {
    const handleUpdate = () => setSiteSettings(SiteSettingsService.getSettings());
    window.addEventListener('site_settings_updated', handleUpdate);
    return () => window.removeEventListener('site_settings_updated', handleUpdate);
  }, []);

  const brandName = siteSettings.brand.name || 'Wobbles WebStudio';
  const emailDisplay = siteSettings.contact.email || siteConfig.contact.email;
  const phoneDisplay = siteSettings.contact.phoneDisplay || siteConfig.contact.phoneDisplay;

  return (
    <footer className="on-dark" id="footer" aria-labelledby="footer-title">
      <div className="footer__sheet m-band-4" aria-hidden="true" />
      <div className="footer__inner l-wrap">
        <div className="footer__top">
          <div className="footer__pitch">
            <h2 className="m-text-5" id="footer-title">
              {lang === 'ta'
                ? 'உள்ளூர் வணிகங்களுக்கான மொபைல்-முதல் இணையதளங்கள்.'
                : 'Mobile-first websites built for local growth.'}
            </h2>
            <p className="m-text-4">
              {siteSettings.brand.tagline ||
                'Helping restaurants, cafes, clinics, and local shops turn visitors into WhatsApp customers.'}
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="m-link m-text-6 bg-transparent border-0 p-0 cursor-pointer"
            >
              {lang === 'ta' ? 'மேலே செல்ல' : 'Back to the top'}
            </button>
          </div>

          <div className="footer__cols m-text-6">
            <div className="footer__col">
              <h2 className="m-text-6">Explore</h2>
              <ul>
                <li>
                  <Link className="m-link-2" to="/#listen">How it works</Link>
                </li>
                <li>
                  <Link className="m-link-2" to="/#pricing">Pricing Plans</Link>
                </li>
                <li>
                  <Link className="m-link-2" to="/#setup">3-Step Process</Link>
                </li>
                <li>
                  <Link className="m-link-2" to="/demos">Live Demos</Link>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h2 className="m-text-6">Direct Contact</h2>
              <ul>
                <li>
                  <a
                    className="m-link-2"
                    href={getWhatsAppUrl('Hi Viswaas, I would like a website quotation.')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp {phoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="m-link-2 break-all" href={`mailto:${emailDisplay}`}>
                    {emailDisplay}
                  </a>
                </li>
                <li>
                  <Link className="m-link-2" to="/#contact">Get Quotation</Link>
                </li>
                <li>
                  <a className="m-link-2" href="#faq">Questions</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h2 className="m-text-6">Platform</h2>
              <ul>
                <li>
                  <Link className="m-link-2" to="/onboarding">Client Onboarding</Link>
                </li>
                <li>
                  <Link className="m-link-2" to="/admin/login">Admin Portal</Link>
                </li>
                <li>
                  <a
                    className="m-link-2"
                    href={siteSettings.contact.githubUrl || siteConfig.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__brand" aria-hidden="true">
          <svg className="footer__logo" viewBox="0 0 40 28">
            <path className="footer__logo-a" pathLength="1" d="M3 19C10 5 17 5 21 14s11 9 16-6" />
            <path className="footer__logo-b" pathLength="1" d="M3 10c7 13 14 13 18 4s11-10 16 5" />
          </svg>
          <p className="footer__word">{brandName}</p>
        </div>

        <div className="footer__legal m-text-7">
          <p>© {new Date().getFullYear()} {brandName} • Built in Coimbatore, India • Crafted by <strong className="text-[#33cc7a] font-semibold">Viswaa Web</strong></p>
          <ul>
            <li>
              <a className="m-link" href="#pricing">Pricing</a>
            </li>
            <li>
              <a className="m-link" href="#contact">WhatsApp Quote</a>
            </li>
            <li>
              <Link className="m-link" to="/admin/login">Admin</Link>
            </li>
          </ul>
        </div>

        <p className="footer__note m-text-7">
          All website packages include full client ownership of domain and deployment. Hosting and custom domain registration renewals are billed directly by respective providers.
        </p>
      </div>
    </footer>
  );
};
