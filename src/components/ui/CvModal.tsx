import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, FileText, Download, AlertCircle, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION_TIMELINE, PROFILE } from '../../data/portfolio';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContactClick: () => void;
}

export function CvModal({ isOpen, onClose, onContactClick }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const hasCvFile = Boolean(PROFILE.cv.fileUrl);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030510]/80 light:bg-slate-900/45 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-xl rounded-2xl p-6 sm:p-8 text-slate-200 light:text-slate-700 border border-violet-500/30 light:border-violet-200"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 light:border-slate-200 bg-white/5 light:bg-slate-100 text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-950 hover:border-violet-400/40 transition-colors cursor-pointer"
              aria-label="Close CV dialog"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 light:bg-violet-100 border border-violet-500/30 light:border-violet-200 text-violet-300 light:text-violet-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 id="cv-modal-title" className="font-display text-xl font-bold text-white light:text-slate-900">
                  Curriculum Vitae — {PROFILE.fullName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600">
                  {PROFILE.fullTitle}
                </p>
              </div>
            </div>

            {!hasCvFile ? (
              <div className="mb-6 rounded-xl border border-amber-400/25 light:border-amber-300 bg-amber-500/10 light:bg-amber-50 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-300 light:text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-amber-100/90 light:text-amber-900 leading-relaxed">
                  <p className="font-semibold text-amber-200 light:text-amber-950">CV PDF Placeholder</p>
                  <p className="mt-1 text-amber-100/80 light:text-amber-800">
                    The downloadable CV file has not been uploaded yet. Add your PDF at{' '}
                    <code className="font-mono text-xs bg-black/30 light:bg-amber-100 px-1.5 py-0.5 rounded">
                      public/cv/{PROFILE.cv.fileName}
                    </code>{' '}
                    and set <code className="font-mono text-xs bg-black/30 light:bg-amber-100 px-1.5 py-0.5 rounded">PROFILE.cv.fileUrl</code> in{' '}
                    <code className="font-mono text-xs bg-black/30 light:bg-amber-100 px-1.5 py-0.5 rounded">src/data/portfolio.ts</code>.
                  </p>
                </div>
              </div>
            ) : null}

            {/* Authentic summary snapshot from portfolio data */}
            <div className="space-y-4 rounded-xl bg-[#050816]/70 light:bg-slate-50 border border-white/10 light:border-slate-200 p-4 sm:p-5 text-sm">
              <div>
                <div className="flex items-center gap-2 text-violet-300 light:text-violet-700 font-medium mb-1.5">
                  <Sparkles className="h-4 w-4" />
                  <span>Profile Summary</span>
                </div>
                <p className="text-slate-300 light:text-slate-600 leading-relaxed text-xs sm:text-sm">
                  {ABOUT_CONTENT.paragraphs[0]} {ABOUT_CONTENT.paragraphs[1]}
                </p>
              </div>

              <div className="border-t border-white/10 light:border-slate-200 pt-3">
                <div className="flex items-center gap-2 text-violet-300 light:text-violet-700 font-medium mb-2">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 light:text-slate-600">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <li key={edu.id} className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-white light:text-slate-900 font-medium">{edu.degree}</strong>
                        {edu.institution ? ` — ${edu.institution}` : ''}
                        {edu.detail ? ` (${edu.detail})` : ''}
                      </span>
                      {edu.status && (
                        <span className="rounded-full bg-violet-500/20 light:bg-violet-100 border border-violet-500/30 light:border-violet-200 px-2 py-0.5 text-[11px] text-violet-200 light:text-violet-700">
                          {edu.status}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 light:border-slate-200 pt-3">
                <div className="flex items-center gap-2 text-violet-300 light:text-violet-700 font-medium mb-1.5">
                  <Code2 className="h-4 w-4" />
                  <span>Core Stack</span>
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600">
                  Java, JavaScript, TypeScript, Python, React.js, React Native, Tailwind CSS, Node.js, Express.js, MySQL, MongoDB, Firebase, Supabase, Git, Docker, Figma
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="rounded-xl border border-white/15 light:border-slate-200 bg-white/5 light:bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-200 light:text-slate-700 hover:border-violet-400/40 hover:bg-white/10 light:hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Request CV via Contact
              </button>

              {hasCvFile && PROFILE.cv.fileUrl ? (
                <a
                  href={PROFILE.cv.fileUrl}
                  download={PROFILE.cv.fileName}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:brightness-110 transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600/30 light:bg-violet-100 border border-violet-500/30 light:border-violet-200 px-5 py-2.5 text-sm font-semibold text-violet-200/60 light:text-violet-400 cursor-not-allowed"
                  title="Upload your CV PDF first to enable direct download"
                >
                  <Download className="h-4 w-4" />
                  PDF Not Yet Uploaded
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
