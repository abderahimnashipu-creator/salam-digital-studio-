import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyVault } from '@/components/CaseStudyVault';
import ArchitectureSimulator from '@/components/ArchitectureSimulator';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import { ExecutiveBriefForm } from '@/components/ExecutiveBriefForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="salam-galaxy-bg min-h-screen text-[#FAF8F3]">
      <Navbar />
      <main className="relative">
        <HeroSection />
        <CaseStudyVault />
        <ArchitectureSimulator />
        <CapabilitiesSection />
        <ExecutiveBriefForm />
      </main>
      <Footer />
    </div>
  );
}
