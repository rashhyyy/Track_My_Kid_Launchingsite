import { AnimatePresence, motion } from 'motion/react';
import { Facebook, Instagram, Sparkles, X } from 'lucide-react';

interface SocialComingSoonButtonsProps {
  onClick: () => void;
  variant?: 'light' | 'dark';
  label?: string;
}

export function SocialComingSoonButtons({
  onClick,
  variant = 'light',
  label,
}: SocialComingSoonButtonsProps) {
  const buttonClass =
    variant === 'dark'
      ? 'flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition hover:scale-105 hover:border-[#E5B84B]/60 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]'
      : 'flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-500 shadow-2xs transition hover:scale-110 hover:border-[#E5B84B] hover:bg-[#FFF9E8] hover:text-[#9E6600] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]';

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onClick}
        aria-label="Track My Kid on Instagram (Coming Soon)"
        className={buttonClass}
      >
        <Instagram className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onClick}
        aria-label="Track My Kid on Facebook (Coming Soon)"
        className={buttonClass}
      >
        <Facebook className="h-3.5 w-3.5" />
      </button>
      {label && (
        <span
          className={`ml-1 text-[11.5px] font-medium ${
            variant === 'dark' ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

interface SocialComingSoonToastProps {
  isOpen: boolean;
  onDismiss: () => void;
}

export function SocialComingSoonToast({
  isOpen,
  onDismiss,
}: SocialComingSoonToastProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-4 right-4 z-50 flex items-start gap-3 rounded-2xl border border-[#E5B84B]/45 bg-[#0F2942] p-4 text-white shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E2A322]/20 text-[#E5B84B]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-extrabold text-white">
              Coming Soon! ✨
            </p>
            <p className="mt-0.5 text-[12px] leading-snug text-slate-300">
              Our official social media page will be available soon. Stay
              connected with Track My Kid!
            </p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
