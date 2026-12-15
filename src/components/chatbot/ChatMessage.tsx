import { motion } from 'motion/react';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import type { ChatMessageItem } from '@/types/chatbot';

interface ChatMessageProps {
  message: ChatMessageItem;
  onGoToWaitlist: () => void;
  shouldReduceMotion: boolean;
}

export function ChatMessage({
  message,
  onGoToWaitlist,
  shouldReduceMotion,
}: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 10, scale: 0.98 }
      }
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#142B4D] text-[#5B91FF] shadow-2xs">
          <Bot className="h-3.5 w-3.5" />
        </div>
      )}

      <div
        className={`flex max-w-[82%] flex-col ${
          isUser ? 'items-end' : 'items-start'
        }`}
      >
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-[1.55] shadow-2xs ${
            isUser
              ? 'rounded-br-sm bg-gradient-to-br from-[#3478F6] to-[#5B91FF] text-white'
              : 'rounded-bl-sm border border-slate-200/80 bg-white text-[#172B45]'
          }`}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>

          {!isUser && message.showWaitlistCta && (
            <div className="mt-3 rounded-xl border border-[#3478F6]/20 bg-[#F4F7FB] p-2.5">
              <p className="text-[11.5px] font-medium leading-snug text-[#172B45]">
                Would you like to be among the first to hear about Track My Kid?
                Join our waitlist!
              </p>
              <button
                type="button"
                onClick={onGoToWaitlist}
                className="group mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#3478F6] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-2xs transition hover:bg-[#2463DC] active:scale-[0.98]"
              >
                <Sparkles className="h-3 w-3" />
                <span>Go to Waitlist</span>
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          )}
        </div>

        <span className="mt-1 px-1 text-[10px] font-medium text-[#66758A]">
          {message.timestamp}
        </span>
      </div>
    </motion.div>
  );
}
