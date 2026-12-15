import { motion } from 'motion/react';
import { Bot } from 'lucide-react';

interface TypingIndicatorProps {
  shouldReduceMotion: boolean;
}

export function TypingIndicator({ shouldReduceMotion }: TypingIndicatorProps) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-end gap-2"
      aria-label="Assistant is typing"
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#142B4D] text-[#5B91FF] shadow-2xs">
        <Bot className="h-3.5 w-3.5" />
      </div>

      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-4 py-3 shadow-2xs">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={
              shouldReduceMotion
                ? { opacity: [0.4, 1, 0.4] }
                : { y: [0, -4, 0], opacity: [0.45, 1, 0.45] }
            }
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: dot * 0.16,
              ease: 'easeInOut',
            }}
            className="h-1.5 w-1.5 rounded-full bg-[#3478F6]"
          />
        ))}
      </div>
    </motion.div>
  );
}
