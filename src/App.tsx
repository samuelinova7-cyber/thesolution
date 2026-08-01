/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import TrustBar from './components/TrustBar';
import WhyChoose from './components/WhyChoose';
import TrustProcess from './components/TrustProcess';
import Founder from './components/Founder';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import CustomerStory from './components/CustomerStory';
import ServiceAreaMap from './components/ServiceAreaMap';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Testimonials />
          <TrustBar />
          <WhyChoose />
          <Founder />
          <TrustProcess />
          <Services />
          <Portfolio />
          <CustomerStory />
          <ServiceAreaMap />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

