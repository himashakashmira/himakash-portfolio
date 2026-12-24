import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS, SocialLink } from './data/portfolio';
import { AmbientBackground } from './components/ui/AmbientBackground';
import { CustomCursor } from './components/ui/CustomCursor';
import { PageLoader } from './components/ui/PageLoader';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { SectionDivider } from './components/ui/SectionDivider';
import { CvModal } from './components/ui/CvModal';
import { ToastMessage, ToastNotification } from './components/ui/ToastNotification';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (title: string, description?: string, variant: 'info' | 'success' = 'info') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), title, description, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4500);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSocialClick = useCallback(
    (social: SocialLink) => {
      if (social.href) {
        if (social.href.startsWith('mailto:')) {
          window.location.href = social.href;
        } else {
          window.open(social.href, '_blank', 'noopener,noreferrer');
        }
        return;
      }

      showToast(
        `${social.label} Link Placeholder`,
        `Replace "${social.displayValue}" in src/data/portfolio.ts with your real ${social.label} URL.`,
        'info'
      );
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050816] light:bg-[#F8FAFC] text-slate-100 light:text-slate-900 transition-colors duration-300">
        <PageLoader />
        <ScrollProgress />
        <CustomCursor />
        <AmbientBackground />

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenCv={() => setCvModalOpen(true)}
        />

        <main className="relative z-10">
          <Hero
            onNavigate={handleNavigate}
            onOpenCv={() => setCvModalOpen(true)}
            onSocialClick={handleSocialClick}
          />
          <SectionDivider />
          <FeaturedProjects onNavigate={handleNavigate} />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Education />
          <SectionDivider />
          <Projects
            onPlaceholderLink={(label, detail) => showToast(label, detail, 'info')}
          />
          <SectionDivider />
          <Contact
            onSocialClick={handleSocialClick}
            onNotify={showToast}
          />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSocialClick={handleSocialClick}
        />

        <CvModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          onContactClick={() => handleNavigate('contact')}
        />

        <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
