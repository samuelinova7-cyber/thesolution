import React from 'react';
import { Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const paymentMethods = [
  {
    name: 'Visa',
    type: 'card',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#0E4595" />
        <path d="M14.5 16.5L16.3 7.5H18.7L16.9 16.5H14.5ZM24.2 7.7C23.7 7.5 22.9 7.3 22 7.3C19.3 7.3 17.4 8.7 17.4 10.7C17.4 12.2 18.8 13 19.8 13.5C20.8 14 21.2 14.3 21.2 14.8C21.2 15.5 20.4 15.8 19.6 15.8C18.4 15.8 17.7 15.5 17.1 15.2L16.7 17.1C17.3 17.4 18.4 17.6 19.6 17.6C22.5 17.6 24.3 16.2 24.3 14.1C24.3 11.2 20.2 11 20.2 9.8C20.2 9.4 20.6 9 21.5 9C22.2 9 23 9.2 23.5 9.4L24.2 7.7ZM29.2 7.5H27.3C26.7 7.5 26.2 7.7 26 8.2L22.6 16.5H25.1L25.6 15.1H28.7L29 16.5H31.2L29.2 7.5ZM26.3 13.2L27.4 10.1C27.4 10.1 27.7 9.3 27.8 8.9L28.2 13.2H26.3ZM12.9 7.5L10.6 13.8L10.3 12.3C9.8 10.7 8.3 8.9 6.6 8L8.7 16.5H11.2L15.3 7.5H12.9Z" fill="white" />
        <path d="M7.8 7.5H4L3.9 7.7C6.9 8.5 9.4 10.5 10.2 12.5L9.3 8.1C9.2 7.7 8.8 7.5 7.8 7.5Z" fill="#F7A600" />
      </svg>
    ),
  },
  {
    name: 'MasterCard',
    type: 'card',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#1A1F2C" />
        <circle cx="14" cy="12" r="7" fill="#EB001B" />
        <circle cx="22" cy="12" r="7" fill="#F79E1B" fillOpacity="0.9" />
        <path d="M18 6.7A6.98 6.98 0 0015.3 12c0 2.2.9 4.1 2.7 5.3a6.98 6.98 0 002.7-5.3c0-2.2-.9-4.1-2.7-5.3z" fill="#FF5F00" />
      </svg>
    ),
  },
  {
    name: 'American Express',
    type: 'card',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#006FCF" />
        <path d="M6 10H8.5L9.5 12.2L10.5 10H13V14H11.5V11.5L10 14H9L7.5 11.5V14H6V10ZM14 10H18V11.2H15.5V11.8H17.5V12.8H15.5V12.8H18V14H14V10ZM20 10H21.5L22.8 11.8L24.1 10H25.6L23.6 12L25.6 14H24.1L22.8 12.2L21.5 14H20L22 12L20 10Z" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Discover',
    type: 'card',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#231F20" />
        <path d="M4 10.5C4 9.1 5.1 8 6.5 8H8V16H6.5C5.1 16 4 14.9 4 13.5V10.5ZM10 8H12V16H10V8ZM14 13.5C14 14.9 15.1 16 16.5 16C17.9 16 19 14.9 19 13.5V10.5C19 9.1 17.9 8 16.5 8C15.1 8 14 9.1 14 10.5V13.5Z" fill="white" />
        <circle cx="23.5" cy="12" r="3.5" fill="#F47A20" />
      </svg>
    ),
  },
  {
    name: 'Zelle',
    type: 'transfer',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#7414CA" />
        <path d="M12 7H24V9.5L16 14.5H24V17H12V14.5L20 9.5H12V7Z" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Venmo',
    type: 'transfer',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="36" height="24" rx="4" fill="#008CFF" />
        <path d="M22.5 7C23.6 8.5 24 10.1 24 12C24 15.8 20.8 20 17.2 20H12L9.5 7H14.2L15.6 15.2C17.3 12.8 18.8 10.2 18.8 8.6C18.8 7.8 18.5 7.3 18 7H22.5Z" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Cash, Check & eCheck',
    type: 'cash',
    svg: (
      <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs px-2.5 py-1 bg-emerald-950/80 border border-emerald-500/30 rounded-md">
        <Banknote className="w-4 h-4 text-emerald-400" />
        <span>Cash & Checks</span>
      </div>
    ),
  },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0D223A] text-white py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Header with Branding */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-800 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <img 
              src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1785548030/WhatsApp_Image_2026-07-31_at_10.33.04_PM_xobtpd.jpg"
              alt="The Solution Remodeling & Construction Logo"
              referrerPolicy="no-referrer"
              className="h-16 w-auto rounded-xl object-contain shadow-md border border-slate-700 bg-white p-1"
            />
            <div>
              <h3 className="font-extrabold text-2xl text-white tracking-tight">
                The Solution Remodeling & Construction
              </h3>
              <p className="text-slate-400 text-sm mt-0.5 font-medium">
                {t('footer.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-white">{t('footer.licensed')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-orange" />
              <span className="font-semibold text-white">{t('footer.estimates')}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods Section */}
        <div className="py-10 text-center border-b border-slate-800">
          <div className="mb-6">
            <span className="text-slate-300 font-extrabold text-xs sm:text-sm tracking-widest uppercase font-sans">
              {t('footer.weAccept')}
            </span>
          </div>

          {/* Payment Badges Grid / Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            {paymentMethods.map((pm, idx) => (
              <div
                key={idx}
                className="bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-xl px-3.5 py-2 flex items-center justify-center shadow-md hover:shadow-brand-orange/10 transition-all duration-200 group"
                title={pm.name}
              >
                {pm.svg}
              </div>
            ))}
          </div>
        </div>

        {/* Copyright Footer Line */}
        <div className="pt-8 text-center">
          <p className="text-slate-400 text-xs sm:text-sm font-medium">
            {t('footer.copyright')}
          </p>
        </div>

      </div>
    </footer>
  );
}


