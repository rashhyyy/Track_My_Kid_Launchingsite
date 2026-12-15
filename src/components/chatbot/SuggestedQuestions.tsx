import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { CHATBOT_FAQ_ITEMS, type FaqItem } from '@/data/chatbotFaq';

interface SuggestedQuestionsProps {
  onSelect: (item: FaqItem) => void;
  disabled: boolean;
  shouldReduceMotion: boolean;
}

export function SuggestedQuestions({
  onSelect,
  disabled,
  shouldReduceMotion,
}: SuggestedQuestionsProps) {
  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center gap-1.5 px-0.5">
        <Sparkles className="h-3 w-3 text-[#3478F6]" />
        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#66758A]">
          Frequently Asked Questions
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CHATBOT_FAQ_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(item)}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              whileHover={
                shouldReduceMotion || disabled
                  ? undefined
                  : { y: -1, scale: 1.015 }
              }
              whileTap={
                shouldReduceMotion || disabled ? undefined : { scale: 0.98 }
              }
              transition={{
                duration: 0.25,
                delay: shouldReduceMotion ? 0 : index * 0.035,
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#3478F6]/20 bg-white px-3 py-1.5 text-left text-[12px] font-medium text-[#172B45] shadow-2xs transition hover:border-[#3478F6] hover:bg-[#3478F6]/5 hover:text-[#3478F6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-[#3478F6]" />
              <span>{item.question}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
