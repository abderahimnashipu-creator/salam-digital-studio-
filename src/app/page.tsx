'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyVault } from '@/components/CaseStudyVault';
import ArchitectureSimulator from '@/components/ArchitectureSimulator';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import { ExecutiveBriefForm } from '@/components/ExecutiveBriefForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [preset, setPreset] = useState<any>(null);

  const handleSelectPreset = (selected: any) => {
    setPreset(selected);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="salam-galaxy-bg min-h-screen text-[#FAF8F3]">
      <Navbar />
      <main className="relative">
        <HeroSection />
        <CaseStudyVault onSelectPreset={handleSelectPreset} />
        <ArchitectureSimulator />
        <CapabilitiesSection />
        <ExecutiveBriefForm preset={preset} />
      </main>
      <Footer />
    </div>
  );
}
