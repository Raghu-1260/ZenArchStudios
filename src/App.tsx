import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { SelectedWork } from './components/SelectedWork';
import { ServicesBento } from './components/ServicesBento';
import { ZenArchAISection } from './components/ZenArchAISection';
import { ServiceCategoryId } from './types/studio';

export function App() {
  const [highlightedService, setHighlightedService] = useState<ServiceCategoryId | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<string | undefined>(undefined);
  const [contactDiscipline, setContactDiscipline] = useState<string | undefined>(undefined);

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectHeroService = (serviceId: ServiceCategoryId) => {
    setHighlightedService(serviceId);
    scrollToSection('#services');
  };

  const handleJumpToContact = (topic: string) => {
    setContactDiscipline(topic);
    scrollToSection('#contact');
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F3EFEA]">
      <Navbar
        onStartProject={() => {
          setModalTopic(undefined);
          setModalOpen(true);
        }}
      />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('#work')}
          onBookConsultation={() => {
            setModalTopic('Spatial 3D & Virtual Tours');
            setModalOpen(true);
          }}
          onSelectService={handleSelectHeroService}
        />

        <ServicesBento
          highlightedService={highlightedService}
          onStartProjectWithDiscipline={handleJumpToContact}
        />

        <SelectedWork onStartProjectWithDiscipline={handleJumpToContact} />

        <ZenArchAISection />

        <CredentialsSection onSelectEngagement={handleJumpToContact} />

        <ContactSection
          key={contactDiscipline ?? 'default'}
          preselectedDiscipline={contactDiscipline}
        />
      </main>

      <Footer />

      <ProjectModal
        open={modalOpen}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
        onJumpToContact={handleJumpToContact}
      />
    </div>
  );
}

export default App;
