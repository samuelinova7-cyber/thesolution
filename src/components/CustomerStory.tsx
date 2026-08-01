import React from 'react';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function CustomerStory() {
  const { t } = useLanguage();

  const whatsappMessage = encodeURIComponent(
    "Hi! I visited your website and would like to get a Free Quote directly for my remodeling project."
  );
  const whatsappUrl = `https://wa.me/13213679099?text=${whatsappMessage}`;

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      {/* Decorative ambient gradient spots */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Family Photo with Verified Badge Overlay */}
          <motion.div 
            className="lg:col-span-5 relative mx-auto max-w-md lg:max-w-none w-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl shadow-xl overflow-hidden border border-slate-200/80 bg-white group">
              <img 
                src="https://res.cloudinary.com/dky9oxhzt/image/upload/v1785547321/WhatsApp_Image_2026-07-31_at_10.21.12_PM_f8b4q9.jpg" 
                alt="Verified Client Story - Miller Family Kitchen Remodel by The Solution" 
                className="w-full h-auto object-cover object-center max-h-[520px] group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Gradient Overlay for bottom subtle contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />

              {/* Verified Badge Badge Overlay (Top Left) */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-brand-navy px-3.5 py-1.5 rounded-full shadow-lg border border-slate-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-bold text-xs sm:text-sm tracking-wide">
                  {t('story.verified')}
                </span>
              </div>

              {/* Photo Caption Overlay (Bottom) */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-bold text-sm sm:text-base drop-shadow-md">
                  The Miller Family in Their Newly Remodeled Kitchen
                </p>
                <p className="text-xs text-slate-200 font-medium drop-shadow-md">
                  Orlando, FL • Full Main-Floor Transformation
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Story Text, Testimonial Card & WhatsApp CTA */}
          <motion.div 
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Top Orange Tag */}
            <div>
              <span className="text-brand-orange font-bold text-xs sm:text-sm tracking-widest uppercase bg-brand-orange/10 px-4 py-1.5 rounded-full border border-brand-orange/20 inline-block">
                {t('story.tag')}
              </span>
            </div>

            {/* Headline H2 */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
              {t('story.title')}
            </h2>

            {/* Highlight Testimonial Card */}
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/90 shadow-md relative group hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-brand-orange/20 shrink-0" />
              </div>

              {/* Quote Text */}
              <p className="text-gray-700 text-base sm:text-lg italic leading-relaxed mb-5 font-serif">
                "{t('story.quote')}"
              </p>

              {/* Author & Location */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-brand-navy text-base">
                    {t('story.author')}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium">
                    {t('story.location')}
                  </p>
                </div>
                <span className="bg-emerald-500/10 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                  Verified Project
                </span>
              </div>
            </div>

            {/* Closing text */}
            <p className="text-gray-600 text-base sm:text-lg font-medium leading-relaxed">
              {t('story.closing')}
            </p>

            {/* High Conversion WhatsApp CTA Button */}
            <div className="pt-2">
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
                  {t('story.cta')}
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
