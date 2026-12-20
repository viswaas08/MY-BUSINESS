import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../config/siteConfig';
import { SiteSettingsService } from '../services/siteSettingsService';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [siteSettings, setSiteSettings] = useState(SiteSettingsService.getSettings());
  const location = useLocation();
  const navigate = useNavigate();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleSettingsUpdate = () => {
      setSiteSettings(SiteSettingsService.getSettings());
    };
    window.addEventListener('site_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('site_settings_updated', handleSettingsUpdate);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const handleHashNav = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    setOpen(false);
    const localTarget = document.querySelector(hash);
    if (localTarget) {
      localTarget.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
    }
  };

  const quotationUrl = getWhatsAppUrl(
    `Hi ${siteSettings.brand.developer || 'Viswaas'}, I would like to get a quotation for a website for my business.`
  );

  const brandName = siteSettings.brand.name || 'Wobbles WebStudio';

  return (
    <header className="on-dark" id="nav">
      <nav className="nav__bar" aria-label="Main">
        <Link className="nav__brand" to="/" aria-label={`${brandName}, back to top`}>
          <svg className="nav__mark" viewBox="0 0 40 28" aria-hidden="true">
            <path className="nav__mark-a" d="M3 19C10 5 17 5 21 14s11 9 16-6" />
            <path className="nav__mark-b" d="M3 10c7 13 14 13 18 4s11-10 16 5" />
          </svg>
          <span className="nav__word">{brandName}</span>
        </Link>

        <ul className="nav__links m-text-6">
          <li>
            <a className="m-link-2" href="#listen" onClick={(e) => handleHashNav(e, '#listen')}>
              {lang === 'ta' ? 'செயல்பாடு' : 'How it works'}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#pricing" onClick={(e) => handleHashNav(e, '#pricing')}>
              {t.nav.pricing}
            </a>
          </li>
          <li>
            <Link className="m-link-2" to="/demos">
              {t.nav.demos}
            </Link>
          </li>
          <li>
            <a className="m-link-2" href="#setup" onClick={(e) => handleHashNav(e, '#setup')}>
              {t.nav.process}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#faq" onClick={(e) => handleHashNav(e, '#faq')}>
              {lang === 'ta' ? 'கேள்விகள்' : 'Questions'}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#contact" onClick={(e) => handleHashNav(e, '#contact')}>
              {t.nav.contact}
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={toggleLang}
          className="nav__lang-desktop px-2.5 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-white/90 hover:bg-white/10 transition cursor-pointer shrink-0"
          title="Switch Language"
        >
          {lang === 'en' ? 'தமிழ்' : 'EN'}
        </button>

        <a
          className="m-btn-3 nav__cta shrink-0"
          href={quotationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="m-btn__label">{lang === 'ta' ? 'விலை விவரம்' : 'Get Quotation'}</span>
          <span className="m-btn__wave" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </a>

        <button
          className="m-icon-btn nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          ref={toggleRef}
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </nav>

      <div
        className="menu"
        id="mobile-menu"
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <button
          className="m-icon-btn menu__close"
          type="button"
          aria-label="Close menu"
          ref={closeRef}
          onClick={() => {
            setOpen(false);
            toggleRef.current?.focus();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <ul className="menu__links">
          <li>
            <a className="m-link-2" href="#listen" onClick={(e) => handleHashNav(e, '#listen')}>
              {lang === 'ta' ? 'செயல்பாடு' : 'How it works'}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#pricing" onClick={(e) => handleHashNav(e, '#pricing')}>
              {t.nav.pricing}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#setup" onClick={(e) => handleHashNav(e, '#setup')}>
              {t.nav.process}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#faq" onClick={(e) => handleHashNav(e, '#faq')}>
              {lang === 'ta' ? 'கேள்விகள்' : 'Questions'}
            </a>
          </li>
          <li>
            <a className="m-link-2" href="#contact" onClick={(e) => handleHashNav(e, '#contact')}>
              {t.nav.contact}
            </a>
          </li>
          <li>
            <Link className="m-link-2" to="/demos" onClick={() => setOpen(false)}>
              {t.nav.demos}
            </Link>
          </li>
        </ul>

        <div className="flex flex-col gap-3 mt-auto">
          <button
            type="button"
            onClick={toggleLang}
            className="self-start px-4 py-2 rounded-full text-sm font-semibold border border-white/25 text-white/90"
          >
            {lang === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}
          </button>

          <a
            className="m-btn w-full"
            href={quotationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="m-btn__label">{lang === 'ta' ? 'WhatsApp-ல் விலை விவரம் பெறுக' : 'Get Quotation on WhatsApp'}</span>
            <span className="m-btn__wave" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
};
