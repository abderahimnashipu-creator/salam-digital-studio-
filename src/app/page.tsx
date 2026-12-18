'use client';

import { useState } from 'react';
import GalaxyBackground from '@/components/GalaxyBackground';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyVault, CaseStudyPreset } from '@/components/CaseStudyVault';
import ArchitectureSimulator from '@/components/ArchitectureSimulator';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import { ExecutiveBriefForm, BriefPreset } from '@/components/ExecutiveBriefForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [preset, setPreset] = useState<BriefPreset | null>(null);

  const applyAndScroll = (nextPreset: BriefPreset) => {
    setPreset(nextPreset);
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCaseStudy = (cs: CaseStudyPreset) => {
    applyAndScroll({
      track: cs.track,
      features: cs.stack,
      languages: ['EN', 'FR', 'AR', 'ES'],
      savings: cs.metrics,
      sourceLabel: cs.name,
      detailsText: `Similar build to ${cs.name} (${cs.region}): ${cs.summary}`,
    });
  };

  return (
    <div className="relative min-h-screen text-[#FAF8F3]">
      <GalaxyBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <CaseStudyVault onSelectPreset={handleSelectCaseStudy} />
          <ArchitectureSimulator onApplyPreset={applyAndScroll} />
          <CapabilitiesSection />
          <ExecutiveBriefForm preset={preset} />
        </main>
        <Footer />
      </div>
    </div>
  );
}
