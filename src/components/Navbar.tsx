import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { Logo } from './ui/Logo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCv: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenCv }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLight, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#050816]/80 light:bg-white/85 backdrop-blur-xl border-b border-violet-500/20 light:border-violet-200/80 shadow-[0_10px_30px_-10px_rgba(2,6,23,0.85)] light:shadow-[0_10px_30px_-15px_rgba(15,23,42,0.1)]'
          : 'bg-[#050816]/40 light:bg-white/60 backdrop-blur-md border-b border-white/[0.04] light:border-slate-200/60'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl"
          aria-label="HimaKash Home"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] light:border-slate-200/90 bg-[#0B1026]/70 light:bg-slate-100/85 p-1.5 backdrop-blur-lg">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-300 light:text-slate-600 hover:text-white light:hover:text-slate-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Theme Toggle Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/30 light:border-violet-200 bg-[#0B1026]/80 light:bg-white text-violet-200 light:text-violet-700 hover:border-violet-400/70 light:hover:border-violet-400 hover:bg-violet-500/15 light:hover:bg-violet-50 shadow-sm transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isLight ? (
                <motion.span
                  key="moon"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-violet-500/40 light:border-violet-300 bg-violet-500/10 light:bg-violet-50 px-4 py-2 text-sm font-medium text-violet-100 light:text-violet-700 hover:bg-violet-500/20 light:hover:bg-violet-100 hover:border-violet-400/70 hover:shadow-[0_0_22px_rgba(139,92,246,0.3)] light:hover:shadow-[0_4px_18px_rgba(124,58,237,0.16)] transition-all cursor-pointer"
          >
            <Download className="h-4 w-4 text-violet-300 light:text-violet-600" />
            <span>Download CV</span>
          </motion.button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 light:border-slate-200 bg-[#0B1026]/80 light:bg-white text-slate-200 light:text-slate-700 hover:border-violet-500/40 hover:text-white light:hover:text-slate-950 transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-violet-500/20 light:border-slate-200 bg-[#050816]/95 light:bg-white/95 backdrop-blur-2xl"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600/25 to-purple-600/15 light:from-violet-100 light:to-purple-50 text-white light:text-violet-900 border border-violet-500/40 light:border-violet-300'
                        : 'text-slate-300 light:text-slate-700 hover:bg-white/[0.04] light:hover:bg-slate-100 hover:text-white light:hover:text-slate-950'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-violet-400 light:bg-violet-600 shadow-[0_0_8px_#A855F7]" />
                    )}
                  </motion.a>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCv();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
