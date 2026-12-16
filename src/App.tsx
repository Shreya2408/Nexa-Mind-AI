import { useEffect, useState } from 'react';
import { BottomCtaSection } from './components/BottomCtaSection';
import { CoreServicesSection } from './components/CoreServicesSection';
import { Footer } from './components/Footer';
import { HeroBanner } from './components/HeroBanner';
import { HeroSection } from './components/HeroSection';
import { MissionAndReviews } from './components/MissionAndReviews';
import { Navbar, type ThemeMode } from './components/Navbar';
import { PainPointsAndTransformation } from './components/PainPointsAndTransformation';
import { PortalCursor } from './components/PortalCursor';
import { ScopeDrawer } from './components/ScopeDrawer';
import { ThreeDShowcase } from './components/ThreeDShowcase';

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('nexamind-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'light';
}

export function App() {
  const introReady = true;
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'business-automation',
    'whatsapp-automation',
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCoreServiceId, setActiveCoreServiceId] = useState<string | null>(
    '3d-website-development'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('nexamind-theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quickAddService = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setDrawerOpen(true);
  };

  const handleSelectServiceFromNav = (id: string) => {
    setActiveCoreServiceId(id);
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <PortalCursor />

      <Navbar
        introReady={introReady}
        theme={theme}
        onToggleTheme={toggleTheme}
        scopeCount={selectedIds.length}
        onOpenDrawer={() => setDrawerOpen(true)}
        activeServiceId={activeCoreServiceId}
        onSelectServiceFromNav={handleSelectServiceFromNav}
      />

      <main>
        {/* 1st Page: Framed Editorial Hero with 3D Swept Ribbon & Glass Sculpture (Imperial Stone & Forest palette) */}
        <HeroBanner
          introReady={introReady}
          theme={theme}
          onQuickAddService={quickAddService}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        {/* Preserved Existing 1st Page: Planet-Jumping Orbit Portal */}
        <HeroSection
          introReady={introReady}
          onOpenDrawer={() => setDrawerOpen(true)}
          onQuickAddService={quickAddService}
        />

        <PainPointsAndTransformation />

        <CoreServicesSection
          activeServiceId={activeCoreServiceId}
          onSelectService={setActiveCoreServiceId}
          onQuickAddService={quickAddService}
        />

        <ThreeDShowcase
          is3DScoped={selectedIds.includes('3d-website-development')}
          onToggle3DScope={() => toggleService('3d-website-development')}
        />

        <MissionAndReviews />

        <BottomCtaSection onOpenDrawer={() => setDrawerOpen(true)} />
      </main>

      <Footer />

      <ScopeDrawer
        isOpen={drawerOpen}
        selectedIds={selectedIds}
        onClose={() => setDrawerOpen(false)}
        onToggleService={toggleService}
        onRemoveService={(id) =>
          setSelectedIds((prev) => prev.filter((item) => item !== id))
        }
        onClearServices={() => setSelectedIds([])}
      />
    </div>
  );
}

export default App;
