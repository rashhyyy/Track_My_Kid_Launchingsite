import { motion } from 'motion/react';
import { Bot, Sparkles } from 'lucide-react';

interface ChatbotLauncherProps {
  onClick: () => void;
  hasUnreadIndicator: boolean;
  isMinimized: boolean;
  shouldReduceMotion: boolean;
}

export function ChatbotLauncher({
  onClick,
  hasUnreadIndicator,
  isMinimized,
  shouldReduceMotion,
}: ChatbotLauncherProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Friendly Tooltip */}
      <motion.button
        type="button"
        onClick={onClick}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.35, delay: 0.4 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
        className="hidden items-center gap-1.5 rounded-full border border-[#3478F6]/20 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#172B45] shadow-[0_10px_28px_-8px_rgba(20,43,77,0.22)] transition hover:border-[#3478F6]/40 sm:inline-flex"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#3478F6]" />
        <span>
          {isMinimized ? 'Resume AI Assistant' : 'Need help? Ask me!'}
        </span>
      </motion.button>

      {/* Floating Circular Launcher Button */}
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="Open Track My Kid AI Assistant"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -5, 0],
              }
        }
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#142B4D] via-[#1D3E70] to-[#3478F6] text-white shadow-[0_14px_30px_-6px_rgba(20,43,77,0.45)] ring-4 ring-white/90 focus:outline-none focus-visible:ring-[#5B91FF]"
      >
        <Bot className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />

        {/* Subtle Notification Indicator */}
        {hasUnreadIndicator && (
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 flex h-3.5 w-3.5 items-center justify-center"
          >
            {!shouldReduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5B91FF] opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-[#3478F6]" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
