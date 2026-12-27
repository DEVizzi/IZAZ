import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CreativeLabSection } from './components/CreativeLabSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlayableModal } from './components/PlayableModal';
import { ProjectsShelfSection } from './components/ProjectsShelfSection';
import { TechnicalArsenalSection } from './components/TechnicalArsenalSection';
import type { PortfolioMode, ProjectItem } from './data/portfolioData';

function parseModeFromUrl(): PortfolioMode {
  const param = new URLSearchParams(window.location.search).get('mode')?.toLowerCase();
  if (param === 'creative' || param === 'all' || param === 'security') {
    return param;
  }
  return 'security';
}

export function App() {
  const [mode, setMode] = useState<PortfolioMode>(() => parseModeFromUrl());
  const [activePlayable, setActivePlayable] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync URL query param (?mode=security|creative|all) without page reload
  const handleModeChange = useCallback((nextMode: PortfolioMode) => {
    setMode(nextMode);
    const url = new URL(window.location.href);
    url.searchParams.set('mode', nextMode);
    window.history.replaceState({}, '', url.toString());
  }, []);

  // Keep root data-mode attribute in sync for CSS custom properties
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  // Support browser back/forward navigation if query changes
  useEffect(() => {
    const onPopState = () => setMode(parseModeFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyText = useCallback(
    (value: string, label: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(() => showToast(label))
          .catch(() => showToast(value));
      } else {
        showToast(value);
      }
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-mode={mode}
        className="min-h-screen bg-[#07090F] text-slate-100"
      >
        <Navbar mode={mode} onModeChange={handleModeChange} />

        <main>
          <HeroSection
            mode={mode}
            onModeChange={handleModeChange}
            onCopyText={handleCopyText}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {mode === 'security' && (
                <>
                  <ExperienceSection />
                  <TechnicalArsenalSection />
                  <ProjectsShelfSection
                    mode="security"
                    onLaunchPlayable={setActivePlayable}
                  />
                </>
              )}

              {mode === 'creative' && (
                <>
                  <CreativeLabSection />
                  <ProjectsShelfSection
                    mode="creative"
                    onLaunchPlayable={setActivePlayable}
                  />
                </>
              )}

              {mode === 'all' && (
                <>
                  <ExperienceSection />
                  <TechnicalArsenalSection />
                  <CreativeLabSection />
                  <ProjectsShelfSection
                    mode="all"
                    onLaunchPlayable={setActivePlayable}
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          mode={mode}
          onModeChange={handleModeChange}
          onCopyText={handleCopyText}
        />

        <PlayableModal
          project={activePlayable}
          onClose={() => setActivePlayable(null)}
        />

        {/* Global Copy Confirmation Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[#0E131F]/95 px-4 py-2.5 text-xs font-medium text-slate-100 shadow-2xl backdrop-blur-md"
            >
              <CheckCircle2 className="h-4 w-4 accent-text" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
