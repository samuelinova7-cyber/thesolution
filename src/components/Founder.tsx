import React from 'react';
import { ShieldCheck, UserCheck, MessageSquare, Award, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Founder() {
  const { t } = useLanguage();

  const whatsappMessage = encodeURIComponent(
    "Hi! I visited your website and would like to get a Free Quote directly for my remodeling project."
  );
  const whatsappUrl = `https://wa.me/13213679099?text=${whatsappMessage}`;

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden border-y border-slate-200/80">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Owner Photo with Border Frame and Badge */}
          <motion.div 
            className="lg:col-span-5 relative mx-auto max-w-md lg:max-w-none w-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Orange Frame Offset Accent */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-orange to-amber-500 rounded-3xl opacity-20 blur-sm transform -rotate-1 scale-[0.99]" />
            <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-brand-orange rounded-2xl pointer-events-none hidden sm:block" />

            {/* Main Image Box */}
            <div className="relative rounded-2xl shadow-2xl overflow-hidden border-2 border-brand-orange/30 bg-white group">
              <img 
                src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1785546847/WhatsApp_Image_2026-07-31_at_10.12.34_PM_uzxba4.jpg" 
                alt="Founder & Lead Contractor - The Solution" 
                className="w-full h-auto object-cover object-center max-h-[580px] group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Gradient Overlay at Bottom of Image */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-80" />

              {/* Owner Title Bar Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl bg-brand-navy/80 backdrop-blur-md border border-white/10 sm:hidden">
                <p className="font-extrabold text-sm tracking-wide">Lead Contractor & Owner</p>
                <p className="text-xs text-brand-orange font-semibold">The Solution Remodeling & Construction</p>
              </div>
            </div>

            {/* Floating Badge: 10+ Years of Excellence */}
            <motion.div 
              className="absolute -bottom-6 sm:-bottom-5 -right-2 sm:right-4 bg-brand-navy text-white p-4 sm:p-5 rounded-2xl shadow-2xl border-2 border-brand-orange/40 flex items-center gap-3.5 backdrop-blur-lg z-20"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-orange to-amber-500 flex items-center justify-center text-white shrink-0 shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-black text-lg sm:text-xl text-white leading-none">
                  10+ Years
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-300 mt-1">
                  of Excellence
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Authority, Bio, Pillars, and CTA */}
          <motion.div 
            className="lg:col-span-7 space-y-6 pt-4 lg:pt-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Tag / Badge */}
            <div>
              <span className="text-brand-orange font-bold text-xs sm:text-sm tracking-widest uppercase bg-brand-orange/10 px-4 py-1.5 rounded-full border border-brand-orange/20 inline-block">
                {t('founder.tag')}
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
              {t('founder.title')}
            </h2>

            {/* Bio Paragraphs */}
            <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
              <p>
                {t('founder.p1')}
              </p>
              <p className="text-gray-600">
                {t('founder.p2')}
              </p>
            </div>

            {/* 3 Pillars / Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-brand-orange/40 hover:shadow-md transition-all flex sm:flex-col items-center sm:items-start text-left gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                  {t('founder.pillar1')}
                </span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-brand-orange/40 hover:shadow-md transition-all flex sm:flex-col items-center sm:items-start text-left gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                  {t('founder.pillar2')}
                </span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-brand-orange/40 hover:shadow-md transition-all flex sm:flex-col items-center sm:items-start text-left gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                  {t('founder.pillar3')}
                </span>
              </div>
            </div>

            {/* High Conversion WhatsApp CTA Button */}
            <div className="pt-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-orange text-white px-8 py-4 rounded-2xl font-bold text-base sm:text-lg shadow-lg shadow-brand-orange/30 hover:bg-opacity-95 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
              >
                {/* Official WhatsApp SVG Icon */}
                <svg className="w-6 h-6 fill-current text-white shrink-0" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.758.459 3.474 1.33 4.982l-1.413 5.163 5.281-1.385c1.455.793 3.096 1.21 4.787 1.211h.005c5.506 0 9.989-4.479 9.99-9.985.001-2.667-1.034-5.174-2.918-7.062a9.923 9.923 0 0-0-7.072-2.918zm5.952 14.152c-.252.709-1.242 1.302-1.713 1.384-.471.082-1.077.118-1.737-.094-1.127-.361-2.585-1.084-3.722-2.138-1.439-1.334-2.399-2.977-2.673-3.411-.274-.434-.029-.668.188-.885.195-.196.435-.506.652-.759.217-.253.289-.434.433-.722.145-.289.072-.542-.036-.759-.108-.217-.939-2.261-1.286-3.099-.338-.816-.682-.705-.939-.718l-.799-.012c-.289 0-.759.108-1.156.542-.397.434-1.517 1.482-1.517 3.614 0 2.132 1.553 4.191 1.77 4.48.217.289 3.056 4.667 7.404 6.545 1.034.446 1.841.713 2.471.913 1.038.33 1.983.283 2.73.172.833-.124 2.564-1.048 2.925-2.06.361-1.012.361-1.879.253-2.06-.108-.181-.397-.289-.831-.506z"/>
                </svg>

                <span className="text-center">
                  {t('founder.cta')}
                </span>

                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
