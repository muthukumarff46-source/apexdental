import { useState, useEffect, useCallback } from 'react';
import { SceneCanvas } from './components/3d/SceneCanvas';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HeroSection } from './components/sections/HeroSection';
import { ScrollStorySection } from './components/sections/ScrollStorySection';
import { TechSection } from './components/sections/TechSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TransformationSection } from './components/sections/TransformationSection';
import { TrustSection } from './components/sections/TrustSection';
import { DoctorSection } from './components/sections/DoctorSection';
import { AppointmentSection } from './components/sections/AppointmentSection';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(1);
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  // Monitor scroll position across sections (01 -> 08)
  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;

    const currentScroll = window.scrollY;
    const progress = Math.min(1, Math.max(0, currentScroll / totalHeight));
    setScrollProgress(progress);

    // Determine current active section (1 through 8)
    const sectionElements = [
      'hero',
      'story',
      'technology',
      'treatments',
      'transformation',
      'trust',
      'doctor',
      'appointment',
    ];

    for (let i = 0; i < sectionElements.length; i++) {
      const el = document.getElementById(sectionElements[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.2) {
          setActiveSection(i + 1);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-white">
      {/* Loading Preloader Screen */}
      <Preloader isLoading={isLoading} />

      {/* Floating Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Persistent WhatsApp Fast Action */}
      <WhatsAppButton />

      {/* Full-screen 3D Scene Background Canvas */}
      <SceneCanvas
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        hoveredService={hoveredService}
        onLoaded={() => setIsLoading(false)}
      />

      {/* Interactive Storytelling Scroll Sections */}
      <main className="relative z-10">
        <HeroSection onNavigate={handleNavigate} />
        <ScrollStorySection />
        <TechSection />
        <ServicesSection
          onHoverService={(id) => setHoveredService(id)}
          onNavigate={handleNavigate}
        />
        <TransformationSection onNavigate={handleNavigate} />
        <TrustSection />
        <DoctorSection onNavigate={handleNavigate} />
        <AppointmentSection />
      </main>
    </div>
  );
}

export default App;
