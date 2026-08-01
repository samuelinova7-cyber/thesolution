import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const testimonials = [
  {
    name: "Michael R.",
    location: "Orlando, FL",
    service: "Kitchen Remodeling",
    text: "The Solution team did an incredible job on our kitchen remodel! From the new cabinets to the quartz countertops, the craftsmanship was top-notch. They finished the project right on schedule and kept everything clean every day. Highly recommend them to anyone in Central Florida!",
  },
  {
    name: "Sarah L.",
    location: "Winter Park, FL",
    service: "Bathroom Remodeling",
    text: "We hired The Solution to completely renovate our master bathroom, and the results exceeded our expectations. The tile work is flawless! They were professional, polite, and very transparent with pricing. Five stars all the way.",
  },
  {
    name: "David K.",
    location: "Kissimmee, FL",
    service: "Flooring Installation",
    text: "Huge shoutout to the crew! They replaced all the outdated flooring in our home with modern luxury vinyl plank (LVP). The attention to detail around the baseboards and doorways was impressive. Fast, efficient, and super fair pricing.",
  },
  {
    name: "Jessica M.",
    location: "Lake Nona, FL",
    service: "Interior Painting & Repairs",
    text: "Fantastic experience with The Solution Remodeling! They painted our entire interior and fixed several drywall issues. The crew was respectful of our home, covered all our furniture, and left the place spotless. Will definitely hire them again for future projects.",
  },
  {
    name: "Robert & Amanda P.",
    location: "Windermere, FL",
    service: "Full Home Remodel",
    text: "Working with this company was a breeze from start to finish. We needed a full home refresh (cabinets, countertops, and paint). They provided a clear, detailed estimate and stayed within our budget with no hidden fees. True professionals!",
  },
  {
    name: "Elena G.",
    location: "Altamonte Springs, FL",
    service: "Cabinets & Countertops",
    text: "We recently updated our kitchen cabinets and countertops with The Solution. The transformation is night and day! Their team worked quickly without sacrificing quality. If you want honest and skilled contractors, call them.",
  },
];

const infiniteReviews = [...testimonials, ...testimonials];

export default function Testimonials() {
  const { t } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-20 bg-brand-bg overflow-hidden border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-amber-500/20">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>{t('testimonials.badge')}</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight">
          {t('testimonials.title')}
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
          {t('testimonials.subtitle')}
        </p>
      </div>

      {/* Infinite Horizontal Ticker */}
      <div 
        className="relative w-full overflow-hidden py-4 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 w-max"
          animate={{
            x: isPaused ? undefined : ['0%', '-50%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 45,
              ease: 'linear',
            },
          }}
          drag="x"
          dragConstraints={{ left: -2000, right: 0 }}
        >
          {infiniteReviews.map((rev, idx) => (
            <div
              key={idx}
              className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0 bg-white p-7 rounded-2xl shadow-sm border border-gray-200/80 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote size={28} className="text-gray-200" />
                </div>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base mb-6">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-brand-navy text-base">{rev.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{rev.location}</p>
                </div>
                <span className="bg-brand-navy/5 text-brand-navy text-xs font-medium px-2.5 py-1 rounded-md">
                  {rev.service}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="text-center mt-12">
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-brand-orange/20 hover:bg-opacity-95 transition-all duration-300 animate-custom-pulse hover:scale-105"
        >
          <Star className="w-5 h-5 fill-white" />
          <span>{t('testimonials.reviewGoogle')}</span>
        </a>
      </div>
    </section>
  );
}


