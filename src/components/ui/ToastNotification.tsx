import { AnimatePresence, motion } from 'framer-motion';
import { Info, CheckCircle2, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant?: 'info' | 'success';
}

interface ToastNotificationProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function ToastNotification({ toast, onDismiss }: ToastNotificationProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-[90] max-w-sm w-[calc(100vw-2.5rem)]"
          role="status"
          aria-live="polite"
        >
          <div className="glass-panel rounded-2xl border border-violet-500/35 light:border-violet-200 p-4 shadow-[0_20px_50px_rgba(5,8,22,0.85)] light:shadow-[0_18px_40px_rgba(15,23,42,0.14)] flex items-start gap-3">
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                toast.variant === 'success'
                  ? 'bg-emerald-500/15 text-emerald-300 light:text-emerald-700 border border-emerald-500/30'
                  : 'bg-violet-500/15 text-violet-300 light:text-violet-700 border border-violet-500/30'
              }`}
            >
              {toast.variant === 'success' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Info className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white light:text-slate-900">{toast.title}</p>
              {toast.description && (
                <p className="mt-1 text-xs text-slate-300 light:text-slate-600 leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onDismiss}
              className="rounded-lg p-1 text-slate-400 light:text-slate-500 hover:text-white light:hover:text-slate-900 hover:bg-white/10 light:hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
