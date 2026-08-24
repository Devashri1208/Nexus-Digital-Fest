import React, { useState } from 'react';
import { NetworkCanvas } from './components/NetworkCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EcosystemSection } from './components/EcosystemSection';
import { FindYourNexus } from './components/FindYourNexus';
import { EventsSection } from './components/EventsSection';
import { EventModal } from './components/EventModal';
import { NexusLive } from './components/NexusLive';
import { PeopleSection } from './components/PeopleSection';
import { SponsorsSection } from './components/SponsorsSection';
import { ArchivesSection } from './components/ArchivesSection';
import { PassesSection } from './components/PassesSection';
import { FaqSection } from './components/FaqSection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { NexusEvent, PillarCategory } from './types';

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState<NexusEvent | null>(null);
  const [eventPillarFilter, setEventPillarFilter] = useState<PillarCategory | 'ALL'>('ALL');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handlePillarSelectFromEcosystem = (pillar: PillarCategory) => {
    setEventPillarFilter(pillar);
    scrollToSection('events');
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Interactive Network Node Canvas Background */}
      <NetworkCanvas interactive={true} />

      {/* Elegant Dark Subtle Scanline Overlay */}
      <div className="fixed inset-0 scanline opacity-20 pointer-events-none z-30" />

      {/* Ambient Lighting Orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-red-500/5 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Sticky Cyber Navigation */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Section 01: Hero / Digital Entry */}
        <HeroSection
          onEnter={() => scrollToSection('passes')}
          onExploreEvents={() => scrollToSection('events')}
        />

        {/* Section 02: What is Nexus */}
        <AboutSection />

        {/* Section 03: Nexus Ecosystem (5 Pillars) */}
        <EcosystemSection onSelectPillar={handlePillarSelectFromEcosystem} />

        {/* Section 04: Find Your Nexus (Discovery Role Matcher) */}
        <FindYourNexus />

        {/* Section 05: Explore Events Matrix */}
        <EventsSection
          onOpenEventModal={(event) => setSelectedEvent(event)}
          initialPillarFilter={eventPillarFilter}
        />

        {/* Section 06: Nexus Live Broadcast Feed */}
        <NexusLive
          onActionClick={(url) => {
            if (url.startsWith('#')) {
              scrollToSection(url.replace('#', ''));
            }
          }}
        />

        {/* Section 07: Passes & Registration */}
        <PassesSection onNavigateToEvents={() => scrollToSection('events')} />

        {/* Section 08: The People Behind the Nexus */}
        <PeopleSection />

        {/* Section 09: Connected With (Sponsors & Partners) */}
        <SponsorsSection onContactClick={() => scrollToSection('contact')} />

        {/* Section 10: Nexus Archives */}
        <ArchivesSection />

        {/* Section 11: FAQ Accordion */}
        <FaqSection />

        {/* Section 12: Instagram Social Media Hub */}
        <SocialSection />

        {/* Section 13: Connect with Nexus (Contact) */}
        <ContactSection />

        {/* Section 22: Final Dramatic CTA */}
        <FinalCta onEnter={() => scrollToSection('passes')} />
      </main>

      {/* Section 23: Minimal Cyber Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Global Event Deep-Dive Modal */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onSelectPass={() => scrollToSection('passes')}
      />
    </div>
  );
}
