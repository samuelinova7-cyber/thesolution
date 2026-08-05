import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, Paintbrush, Layers, Package, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceData {
  id: string;
  titleKey: string;
  icon: React.ComponentType<{ className?: string }>;
  descriptionKey: string;
  bulletKeys: string[];
  images: { url: string; alt: string }[];
}

const servicesData: ServiceData[] = [
  {
    id: "painting",
    titleKey: "services.painting.title",
    icon: Paintbrush,
    descriptionKey: "services.painting.desc",
    bulletKeys: [
      "services.painting.b1",
      "services.painting.b2",
      "services.painting.b3"
    ],
    images: [
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963282/IMG_4119_wy4z1f.jpg",
        alt: "Interior Painting & Wall Trim Finish"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4115_lfeqlg.jpg",
        alt: "Interior Remodeling & Flooring Detail"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963275/IMG_4108_tjatgm.jpg",
        alt: "High Quality Interior Wall & Drywall Finish"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963275/IMG_4109_bakwih.jpg",
        alt: "Custom Painting & Interior Trim Execution"
      }
    ]
  },
  {
    id: "flooring",
    titleKey: "services.flooring.title",
    icon: Layers,
    descriptionKey: "services.flooring.desc",
    bulletKeys: [
      "services.flooring.b1",
      "services.flooring.b2",
      "services.flooring.b3"
    ],
    images: [
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4115_lfeqlg.jpg",
        alt: "Flooring Installation (Tile, LVP, Hardwood)"
      },
      {
        url: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
        alt: "Hardwood flooring installation"
      },
      {
        url: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80",
        alt: "Modern tile floor in renovated home"
      }
    ]
  },
  {
    id: "cabinets",
    titleKey: "services.cabinets.title",
    icon: Package,
    descriptionKey: "services.cabinets.desc",
    bulletKeys: [
      "services.cabinets.b1",
      "services.cabinets.b2",
      "services.cabinets.b3"
    ],
    images: [
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963275/IMG_4106_lgqur0.jpg",
        alt: "Custom Kitchen Cabinet Installation"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963276/IMG_4110_a6weyo.jpg",
        alt: "Modern Custom Cabinets & Storage"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963276/IMG_4111_pdclsp.jpg",
        alt: "Custom Cabinetry Craftsmanship & Finish"
      }
    ]
  },
  {
    id: "countertops",
    titleKey: "services.countertops.title",
    icon: Sparkles,
    descriptionKey: "services.countertops.desc",
    bulletKeys: [
      "services.countertops.b1",
      "services.countertops.b2",
      "services.countertops.b3"
    ],
    images: [
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963285/IMG_4113_qef7t5.jpg",
        alt: "Quartz & Granite Countertop Installation"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4117_mbfbl8.jpg",
        alt: "Custom Quartz Countertop Finish"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4121_fiq0hk.jpg",
        alt: "Luxury Kitchen Island Granite Surface"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4114_pjerca.jpg",
        alt: "Precision Cut Countertop Edges"
      },
      {
        url: "https://res.cloudinary.com/mcmdjnsb/image/upload/v1785963278/IMG_4115_lfeqlg.jpg",
        alt: "Modern Quartz & Granite Countertop Detail"
      }
    ]
  }
];

function ServiceCard({ service }: { service: ServiceData; key?: React.Key }) {
  const { t } = useLanguage();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % service.images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [service.images.length]);

  const goToPrev = () => {
    setCurrentImgIndex((prev) => (prev - 1 + service.images.length) % service.images.length);
  };

  const goToNext = () => {
    setCurrentImgIndex((prev) => (prev + 1) % service.images.length);
  };

  const IconComponent = service.icon;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        {/* Auto Crossfade Image Slider */}
        <div className="relative w-full aspect-video sm:aspect-[16/10] overflow-hidden bg-gray-100 group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImgIndex}
              src={service.images[currentImgIndex].url}
              alt={service.images[currentImgIndex].alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          </AnimatePresence>

          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>

          {/* Slider Dots */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
            {service.images.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentImgIndex(dotIdx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentImgIndex === dotIdx
                    ? 'w-6 bg-brand-orange'
                    : 'w-2 bg-white/70 hover:bg-white'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
              <IconComponent className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-brand-navy">
              {t(service.titleKey)}
            </h3>
          </div>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
            {t(service.descriptionKey)}
          </p>

          <ul className="space-y-2.5 mb-8">
            {service.bulletKeys.map((bKey, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span>{t(bKey)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Button Footer */}
      <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
        <a
          href="#contact"
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-orange text-white py-3 px-6 rounded-xl font-bold hover:bg-opacity-95 transition-all shadow-sm hover:shadow-md group"
        >
          <span>{t('services.getQuote')}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider bg-brand-orange/10 px-3.5 py-1 rounded-full">
            {t('services.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy mt-3 tracking-tight">
            {t('services.title')}
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* 2-Column Desktop, 1-Column Mobile Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}


