import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative bg-slate-950 text-white py-24 sm:py-32 overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-100"
      >
        <source
          src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1785543260/WhatsApp_Video_2026-07-31_at_9.10.45_PM_my0sni.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay for contrast without blue tint */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 tracking-tight drop-shadow-md"
        >
          {t('hero.title')}
        </motion.h1>
        <p className="text-lg sm:text-2xl mb-10 text-slate-200 max-w-3xl mx-auto font-medium drop-shadow">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-brand-orange text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-opacity-95 transition shadow-xl shadow-brand-orange/30 hover:scale-105 duration-200"
          >
            {t('hero.getEstimate')}
          </a>
          <a
            href="tel:14077280180"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-xl font-bold text-lg transition border border-white/20"
          >
            {t('hero.callNowBtn')}
          </a>
        </div>
      </div>
    </section>
  );
}

