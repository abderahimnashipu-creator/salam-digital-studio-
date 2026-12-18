'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyVault, CaseStudyPreset } from '@/components/CaseStudyVault';
import { ArchitectureSimulator, SimulatorOutput } from '@/components/ArchitectureSimulator';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { ExecutiveBriefForm, BriefPreset } from '@/components/ExecutiveBriefForm';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const [briefPreset, setBriefPreset] = useState<BriefPreset | null>(null);

  const scrollToBrief = () => {
    const el = document.getElementById('brief');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCaseStudy = (cs: CaseStudyPreset) => {
    setBriefPreset({
      track: cs.track,
      features: cs.stack,
      languages: ['English (EN)'],
      savings: '$6,480+',
      sourceLabel: `Similar to ${cs.name}`,
      detailsText: `We are interested in building a platform modeled after ${cs.name} (${cs.stack.join(', ')}). Please share timeline and scoping details.`,
    });
    scrollToBrief();
  };

  const handleApplySimulator = (sim: SimulatorOutput) => {
    setBriefPreset({
      track: sim.track,
      features: sim.features,
      languages: sim.languages,
      savings: sim.savings,
      sourceLabel: `Architecture Lab (${sim.sprint})`,
      detailsText: `Target Track: ${sim.track}\nModules: ${sim.features.join(', ')}\nLanguages: ${sim.languages.join(', ')}\nEstimated Sprint: ${sim.sprint}`,
    });
    scrollToBrief();
  };

  return (
    <div className="min-h-screen bg-[#06241C] text-[#FAF8F3]">
      <Navbar />
      <main>
        <HeroSection />
        <CaseStudyVault onSelectPreset={handleSelectCaseStudy} />
        <ArchitectureSimulator onApplyBrief={handleApplySimulator} />
        <CapabilitiesSection />
        <ExecutiveBriefForm preset={briefPreset} />
      </main>
      <Footer />
    </div>
  );
}
