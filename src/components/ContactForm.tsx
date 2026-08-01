import React, { useState } from 'react';
import { Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ContactForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the text for WhatsApp
    const whatsappMessage = `*New Free Quote Request - The Solution Remodeling*%0A%0A` +
      `*Full Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Email:* ${encodeURIComponent(formData.email)}%0A` +
      `*Phone:* ${encodeURIComponent(formData.phone)}%0A%0A` +
      `*Project Details / Message:*%0A${encodeURIComponent(formData.message)}`;

    // Target WhatsApp Phone: (407) 728-0180 -> 14077280180
    const whatsappUrl = `https://wa.me/14077280180?text=${whatsappMessage}`;

    // Open WhatsApp in new window/tab
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 px-4 overflow-hidden border-t border-gray-200 dark:border-slate-800 flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-85"
      >
        <source
          src="https://res.cloudinary.com/dky9oxhzt/video/upload/v1785544338/grok-video-794ef6cd-e378-40b7-a396-dda96875316c_oqs8as.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm z-10" />

      {/* Form Card Content */}
      <div className="relative z-20 w-full max-w-xl mx-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-10 border border-white/20 dark:border-slate-700">
        
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-white">
            {t('contact.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
            {t('contact.subtitle')}
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-8 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-200">
              {t('contact.submittedTitle')}
            </h3>
            <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-2">
              {t('contact.submittedDesc')}
            </p>
            <button
              onClick={handleSubmit}
              className="mt-4 bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-xl hover:bg-emerald-700 transition"
            >
              {t('contact.openAgain')}
            </button>
          </div>
        ) : (
          <form id="quoteForm" onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
                {t('contact.nameLabel')}
              </label>
              <input 
                type="text" 
                id="name" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t('contact.namePlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:outline-none transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
                {t('contact.emailLabel')}
              </label>
              <input 
                type="email" 
                id="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t('contact.emailPlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:outline-none transition"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
                {t('contact.phoneLabel')}
              </label>
              <input 
                type="tel" 
                id="phone" 
                required 
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder={t('contact.phonePlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:outline-none transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">
                {t('contact.messageLabel')}
              </label>
              <textarea 
                id="message" 
                rows={4} 
                required 
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t('contact.messagePlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-brand-orange focus:border-brand-orange focus:outline-none transition resize-y"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-brand-orange text-white font-bold py-3.5 px-6 rounded-xl hover:bg-opacity-95 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/20 cursor-pointer text-base"
            >
              <Send className="w-5 h-5" />
              <span>{t('contact.sendBtn')}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}


