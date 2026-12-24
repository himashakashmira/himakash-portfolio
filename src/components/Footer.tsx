import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
import { Logo } from './ui/Logo';
import { MagneticWrapper } from './ui/MagneticWrapper';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSocialClick: (social: SocialLink) => void;
}

export function Footer({ onNavigate, onSocialClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSocialIcon = (id: SocialLink['id']) => {
    if (id === 'github') return <FaGithub className="h-4 w-4" />;
    if (id === 'linkedin') return <FaLinkedinIn className="h-4 w-4" />;
    if (id === 'facebook') return <FaFacebookF className="h-4 w-4" />;
    if (id === 'instagram') return <FaInstagram className="h-4 w-4" />;
    return <Mail className="h-4 w-4" />;
  };

  return (
    <footer className="relative z-10 border-t border-violet-500/20 light:border-slate-200/90 bg-[#040613]/90 light:bg-white/90 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
          {/* Left: Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-2.5">
            <Logo size="sm" />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-300 light:text-violet-700">
              {PROFILE.footerTagline}
            </p>
          </div>

          {/* Center: Navigation Shortcuts */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-sm text-slate-400 light:text-slate-600 hover:text-violet-300 light:hover:text-violet-700 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Socials + Back to top */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            {SOCIAL_LINKS.map((social) => {
              const isMail = social.href?.startsWith('mailto:') ?? false;
              const accessibleLabel =
                social.id === 'email'
                  ? `Email ${PROFILE.fullName}`
                  : `${PROFILE.fullName} on ${social.label}`;

              return social.href ? (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={accessibleLabel}
                  title={accessibleLabel}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 light:border-slate-200 bg-[#0B1026] light:bg-slate-50 text-slate-300 light:text-slate-700 hover:border-violet-400/60 light:hover:border-violet-400 hover:text-white light:hover:text-violet-700 transition-colors cursor-pointer"
                >
                  {renderSocialIcon(social.id)}
                </motion.a>
              ) : (
                <motion.button
                  key={social.id}
                  type="button"
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSocialClick(social)}
                  aria-label={`${accessibleLabel} (placeholder)`}
                  title={social.displayValue}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 light:border-slate-200 bg-[#0B1026] light:bg-slate-50 text-slate-300 light:text-slate-700 hover:border-violet-400/60 light:hover:border-violet-400 hover:text-white light:hover:text-violet-700 transition-colors cursor-pointer"
                >
                  {renderSocialIcon(social.id)}
                </motion.button>
              );
            })}

            <MagneticWrapper strength={0.28}>
              <motion.button
                type="button"
                onClick={scrollToTop}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Back to top"
                title="Back to top"
                className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:shadow-[0_0_28px_rgba(56,189,248,0.55)] transition-all cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </MagneticWrapper>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-white/[0.06] light:border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 light:text-slate-600">
          <p>&copy; 2026 {PROFILE.fullName}. All Rights Reserved.</p>
          <p className="text-slate-500 light:text-slate-600">
            Crafted for <span className="text-slate-300 light:text-slate-900 font-medium">{PROFILE.brandName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
