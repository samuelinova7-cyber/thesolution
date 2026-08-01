import React from 'react';
import { ShieldCheck, ClipboardList, Star, Hammer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TrustBar() {
  const { t } = useLanguage();

  const items = [
    { icon: ShieldCheck, text: t('trust.licensed') },
    { icon: ClipboardList, text: t('trust.freeEstimates') },
    { icon: Star, text: t('trust.topRated') },
    { icon: Hammer, text: t('trust.turnkey') },
  ];

  return (
    <div className="bg-white py-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-6">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-brand-navy font-semibold text-sm sm:text-base">
            <item.icon className="text-brand-orange w-5 h-5" />
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}

