import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { OperationalStructure } from './components/OperationalStructure';
import { Differentials } from './components/Differentials';
import { CommercialCTA } from './components/CommercialCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-[#171B22] antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setSelectedService} />
        <OperationalStructure />
        <Differentials />
        <CommercialCTA />
        <Contact preselectedService={selectedService} />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <WhatsAppFloat />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
};

export default App;
