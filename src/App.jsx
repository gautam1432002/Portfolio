import React, { useCallback, useEffect, useRef, useState } from 'react';
import AdaptiveHeader from './components/AdaptiveHeader';
import ProfileSpotlight from './components/ProfileSpotlight';
import MenuCurtain from './components/MenuCurtain';
import HeroSection from './components/HeroSection';
import ManifestoSection from './components/ManifestoSection';
import ProjectStudio from './components/ProjectStudio';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import SkillsBento from './components/SkillsBento';
import TrackRecord from './components/TrackRecord';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [dockPulseKey, setDockPulseKey] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [toasts, setToasts] = useState([]);

  const headerAvatarRef = useRef(null);

  const showToast = useCallback((message, dotColor = '#10B981') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, dotColor }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // Top scroll progress bar
  useEffect(() => {
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(() => {
        const top = window.scrollY || document.documentElement.scrollTop;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollPct(max > 0 ? Math.min(100, Math.max(0, (top / max) * 100)) : 0);
        queued = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#F4F4F1] text-[#111113] selection:bg-[#5B6BFF] selection:text-white">
      {/* Subtle Film Noise Overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #5B6BFF, #22D3EE, #10B981)',
          transition: 'width 0.08s linear',
        }}
        className="fixed top-0 left-0 h-[2.5px] z-[160] pointer-events-none no-print"
      />

      {/* Non-blocking Custom Toast Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[170] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100%-2.5rem)] no-print"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0E0E10] text-[#F7F7F5] text-xs sm:text-sm font-medium border border-white/15 shadow-2xl"
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: t.dotColor }}
            />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      <AdaptiveHeader
        isMenuOpen={isMenuOpen}
        onToggleMenu={setIsMenuOpen}
        onOpenSpotlight={() => {
          setIsMenuOpen(false);
          setIsSpotlightOpen(true);
        }}
        onOpenResume={() => setIsResumeOpen(true)}
        avatarButtonRef={headerAvatarRef}
        isSpotlightOpen={isSpotlightOpen}
        dockPulseKey={dockPulseKey}
      />

      <MenuCurtain
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ProfileSpotlight
        isOpen={isSpotlightOpen}
        headerAvatarRef={headerAvatarRef}
        onRequestClose={() => setIsSpotlightOpen(false)}
        onCloseComplete={() => setDockPulseKey((k) => k + 1)}
        onOpenResume={() => setIsResumeOpen(true)}
        onNotify={showToast}
      />

      <main>
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <ManifestoSection />
        <ProjectStudio
          onOpenCaseStudy={(proj) => setActiveCaseStudy(proj)}
          onNotify={showToast}
        />
        <SkillsBento />
        <TrackRecord />
        <ContactSection
          onOpenResume={() => setIsResumeOpen(true)}
          onNotify={showToast}
        />
      </main>

      <Footer />

      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
