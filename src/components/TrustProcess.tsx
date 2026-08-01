import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, ShieldCheck, Hammer, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TrustProcess() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const totalSteps = 4;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const getStepData = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return {
          badge: t('process.step1.badge'),
          iconEmoji: "📋",
          title: t('process.step1.title'),
          desc: t('process.step1.desc'),
          highlights: [
            { label: t('process.step1.label1'), value: t('process.step1.val1') },
            { label: t('process.step1.label2'), value: t('process.step1.val2') },
            { label: t('process.step1.label3'), value: t('process.step1.val3') }
          ]
        };
      case 2:
        return {
          badge: t('process.step2.badge'),
          iconEmoji: "🛡️",
          title: t('process.step2.title'),
          desc: t('process.step2.desc'),
          highlights: [
            { label: t('process.step2.label1'), value: t('process.step2.val1') },
            { label: t('process.step2.label2'), value: t('process.step2.val2') },
            { label: t('process.step2.label3'), value: t('process.step2.val3') }
          ]
        };
      case 3:
        return {
          badge: t('process.step3.badge'),
          iconEmoji: "🔨",
          title: t('process.step3.title'),
          desc: t('process.step3.desc'),
          highlights: [
            { label: t('process.step3.label1'), value: t('process.step3.val1') },
            { label: t('process.step3.label2'), value: t('process.step3.val2') },
            { label: t('process.step3.label3'), value: t('process.step3.val3') }
          ]
        };
      case 4:
      default:
        return {
          badge: t('process.step4.badge'),
          iconEmoji: "✨",
          title: t('process.step4.title'),
          desc: t('process.step4.desc'),
          highlights: [
            { label: t('process.step4.label1'), value: t('process.step4.val1') },
            { label: t('process.step4.label2'), value: t('process.step4.val2') },
            { label: t('process.step4.label3'), value: t('process.step4.val3') }
          ]
        };
    }
  };

  const step = getStepData(currentStep);
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <section className="py-16 px-4 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-brand-orange font-bold text-sm tracking-widest uppercase bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
          {t('process.badge')}
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-3">
          {t('process.title')}
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-10">
          {t('process.subtitle')}
        </p>

        {/* Timeline & Step Buttons */}
        <div className="relative flex justify-between items-center max-w-2xl mx-auto mb-10 px-4">
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-700 -z-0" />
          <div 
            className="absolute left-6 top-1/2 -translate-y-1/2 h-1 bg-brand-orange transition-all duration-300 -z-0" 
            style={{ width: `calc(${progressPercent}% * 0.88)` }}
          />

          {[1, 2, 3, 4].map((stepNum) => {
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;

            return (
              <button
                key={stepNum}
                onClick={() => setCurrentStep(stepNum)}
                className={`relative z-10 w-12 h-12 rounded-full font-bold transition-all border-4 border-slate-900 cursor-pointer flex items-center justify-center text-base ${
                  isActive
                    ? 'bg-brand-orange text-white scale-110 shadow-lg shadow-brand-orange/30'
                    : isCompleted
                    ? 'bg-brand-orange/80 text-white hover:bg-brand-orange'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
                aria-label={`Step ${stepNum}`}
              >
                {stepNum}
              </button>
            );
          })}
        </div>

        {/* Step Content Card */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-10 shadow-2xl min-h-[320px] flex flex-col justify-between text-left transition-all duration-300">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-brand-orange/20 text-brand-orange border border-brand-orange/30 text-xs font-bold rounded-full uppercase tracking-wide">
                  {step.badge}
                </span>
                <span className="text-2xl">{step.iconEmoji}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {step.title}
              </h3>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                {step.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-700">
                {step.highlights.map((item, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/50">
                    <span className="block text-xs text-slate-400 font-medium mb-0.5">{item.label}</span>
                    <strong className="text-sm sm:text-base text-white">{item.value}</strong>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Card Controls */}
          <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-700/50">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`text-sm font-semibold flex items-center gap-1 transition ${
                currentStep === 1
                  ? 'text-slate-500 opacity-50 cursor-not-allowed'
                  : 'text-slate-300 hover:text-white cursor-pointer'
              }`}
            >
              <ChevronLeft size={18} />
              <span>{t('process.prev')}</span>
            </button>

            <span className="text-xs text-slate-400 font-mono tracking-wider">
              {currentStep} / {totalSteps}
            </span>

            <button
              onClick={handleNext}
              disabled={currentStep === totalSteps}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-2 ${
                currentStep === totalSteps
                  ? 'bg-slate-700 text-slate-400 opacity-50 cursor-not-allowed'
                  : 'bg-brand-orange hover:bg-opacity-90 text-white shadow-md shadow-brand-orange/20 cursor-pointer'
              }`}
            >
              <span>{t('process.next')}</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

