import React from 'react';
import { Phone, MapPin, Clock, ShieldCheck, Star, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const servedCities = [
  'Kissimmee',
  'Orlando',
  'St. Cloud',
  'Winter Garden',
  'Lake Buena Vista',
  'Davenport',
  'Celebration',
  'Winter Park'
];

export default function ServiceAreaMap() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-brand-navy text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Contact & Service Info */}
          <div className="space-y-6">
            <div>
              <span className="text-brand-orange font-bold text-sm tracking-widest uppercase bg-brand-orange/10 px-3.5 py-1 rounded-full border border-brand-orange/20">
                {t('map.badge')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 text-white tracking-tight">
                {t('map.title')}
              </h2>
              <p className="mt-2 text-lg text-slate-300">
                {t('map.subtitle')}
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2.5 rounded-lg bg-brand-orange/20 text-brand-orange shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400">{t('map.phone')}</h4>
                  <div className="text-white font-bold text-base sm:text-lg flex flex-wrap gap-2 mt-0.5">
                    <a href="tel:13213679099" className="hover:text-brand-orange transition">+1 (321) 367-9099</a>
                    <span className="text-slate-500">|</span>
                    <a href="tel:14077280180" className="hover:text-brand-orange transition">(407) 728-0180</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2.5 rounded-lg bg-brand-orange/20 text-brand-orange shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400">{t('map.hub')}</h4>
                  <p className="text-white font-bold text-base mt-0.5">
                    {t('map.hubLocation')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2.5 rounded-lg bg-brand-orange/20 text-brand-orange shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400">{t('map.hours')}</h4>
                  <p className="text-white font-bold text-base mt-0.5">
                    {t('map.hoursVal')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400">{t('map.safety')}</h4>
                  <p className="text-emerald-400 font-bold text-base mt-0.5">
                    {t('map.safetyVal')}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Review CTA Button */}
            <div className="pt-2">
              <a
                href="https://www.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-brand-navy px-6 py-3.5 rounded-xl font-bold shadow-xl hover:bg-slate-100 transition-all duration-200 group border border-slate-200 cursor-pointer"
              >
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-extrabold text-base">{t('map.reviewGoogle')}</span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-navy transition" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Google Map & City Badges */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700/80 h-[400px] sm:h-[450px] relative bg-slate-800">
              <iframe
                title="The Solution Remodeling Service Area Map"
                src="https://maps.google.com/maps?q=Kissimmee%2C%20FL&t=&z=11&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%] contrast-[105%]"
              />
            </div>

            {/* Cities Served Pills */}
            <div>
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">
                {t('map.citiesTitle')}
              </h4>
              <div className="flex flex-wrap gap-2">
                {servedCities.map((city, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700/60 transition cursor-default"
                  >
                    📍 {city}, FL
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

