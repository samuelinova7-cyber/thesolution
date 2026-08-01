import React from 'react';
import { CheckCircle, Clock, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhyChoose() {
  const { t } = useLanguage();

  const reasons = [
    { icon: CheckCircle, title: t('why.qualityTitle'), desc: t('why.qualityDesc') },
    { icon: Clock, title: t('why.timeTitle'), desc: t('why.timeDesc') },
    { icon: Users, title: t('why.teamTitle'), desc: t('why.teamDesc') },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-3">
          {t('why.title')}
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto mb-12 text-base sm:text-lg">
          {t('why.subtitle')}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="flex flex-col items-center bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
              <div className="p-4 rounded-2xl bg-brand-orange/10 mb-5">
                <r.icon size={36} className="text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">{r.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

