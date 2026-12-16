import { useEffect, useState } from 'react';
import { AutomationShowcase } from './components/AutomationShowcase';
import { Footer } from './components/Footer';
import { HeroBanner } from './components/HeroBanner';
import { HeroSection } from './components/HeroSection';
import { IntroPreloader } from './components/IntroPreloader';
import { MissionAndReviews } from './components/MissionAndReviews';
import { Navbar, type ThemeMode } from './components/Navbar';
import { PortalCursor } from './components/PortalCursor';
import { ProcessSection } from './components/ProcessSection';
import { ScopeDrawer } from './components/ScopeDrawer';
import { ServiceCatalog } from './components/ServiceCatalog';
import { SupportedTradesSection } from './components/SupportedTradesSection';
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
  const [introReady, setIntroReady] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'local-service-sites',
    'whatsapp-automation',
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  const openDrawerWithAutomationStack = () => {
    const stackIds = [
      'erp-crm-automation',
      'whatsapp-automation',
      'email-automation',
    ];
    setSelectedIds((prev) => Array.from(new Set([...prev, ...stackIds])));
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <IntroPreloader onComplete={() => setIntroReady(true)} />
      {introReady && <PortalCursor />}

      <Navbar
        introReady={introReady}
        theme={theme}
        onToggleTheme={toggleTheme}
        scopeCount={selectedIds.length}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        {/* 1st Page: Framed Editorial Hero with 3D Swept Ribbon & Glass Sculpture (Imperial Stone & Forest palette) */}
        <HeroBanner
          introReady={introReady}
          theme={theme}
          onQuickAddService={quickAddService}
        />

        {/* Preserved Existing 1st Page: Planet-Jumping Orbit Portal */}
        <HeroSection
          introReady={introReady}
          onOpenDrawer={() => setDrawerOpen(true)}
          onQuickAddService={quickAddService}
        />

        <SupportedTradesSection onQuickAddService={quickAddService} />

        <ServiceCatalog
          selectedIds={selectedIds}
          onToggleService={toggleService}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <ThreeDShowcase
          is3DScoped={selectedIds.includes('portfolios-personal-brands')}
          onToggle3DScope={() => toggleService('portfolios-personal-brands')}
        />

        <AutomationShowcase
          onOpenDrawerWithAutomation={openDrawerWithAutomationStack}
        />

        <MissionAndReviews />

        <ProcessSection
          scopeCount={selectedIds.length}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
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
