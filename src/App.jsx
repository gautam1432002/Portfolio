import React, { useRef, useState } from 'react';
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

  const headerAvatarRef = useRef(null);

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#0B0B0E] selection:bg-[#6366F1] selection:text-white">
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
      />

      <main>
        <HeroSection />
        <ManifestoSection />
        <ProjectStudio onOpenCaseStudy={(proj) => setActiveCaseStudy(proj)} />
        <SkillsBento />
        <TrackRecord />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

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
