import React from 'react';
import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="relative overflow-hidden rounded-lg shadow-sm border border-gray-100 bg-white p-0.5">
            <img 
              src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1785543259/WhatsApp_Image_2026-07-31_at_9.10.46_PM_nluwzo.jpg" 
              alt="The Solution Remodeling & Construction Logo"
              referrerPolicy="no-referrer"
              className="h-11 w-auto rounded-md object-contain"
            />
            {/* Glossy reflection & shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none animate-logo-shine" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-brand-navy leading-tight">The Solution</span>
            <span className="text-[10px] uppercase tracking-wider text-brand-orange font-semibold">Remodeling & Construction</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8 font-semibold text-brand-navy text-sm">
          <a href="#home" className="hover:text-brand-orange transition">{t('nav.home')}</a>
          <a href="#about" className="hover:text-brand-orange transition">{t('nav.about')}</a>
          <a href="#services" className="hover:text-brand-orange transition">{t('nav.services')}</a>
          <a href="#portfolio" className="hover:text-brand-orange transition">{t('nav.portfolio')}</a>
          <a href="#contact" className="hover:text-brand-orange transition">{t('nav.contact')}</a>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <a href="tel:14077280180" className="hidden sm:flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-lg font-bold hover:bg-opacity-95 transition shadow-sm text-sm">
            <Phone size={16} />
            <span>(407) 728-0180</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

