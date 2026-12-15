import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import type { FaqItem } from '@/data/chatbotFaq';
import { buildWhatsAppChatUrl } from '@/lib/whatsapp';
import type { ChatMessageItem } from '@/types/chatbot';
import { ChatbotHeader } from './ChatbotHeader';
import { ChatMessage } from './ChatMessage';
import { SuggestedQuestions } from './SuggestedQuestions';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from './ChatInput';
import { WhatsAppSupportCard } from './WhatsAppSupportCard';

interface ChatbotWindowProps {
  messages: ChatMessageItem[];
  inputValue: string;
  isLoading: boolean;
  showQuestionList: boolean;
  onInputChange: (val: string) => void;
  onSelectFaq: (item: FaqItem) => void;
  onSendMessage: () => void;
  onShowQuestions: () => void;
  onClearConversation: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onGoToWaitlist: () => void;
  shouldReduceMotion: boolean;
}

export function ChatbotWindow({
  messages,
  inputValue,
  isLoading,
  showQuestionList,
  onInputChange,
  onSelectFaq,
  onSendMessage,
  onShowQuestions,
  onClearConversation,
  onMinimize,
  onClose,
  onGoToWaitlist,
  shouldReduceMotion,
}: ChatbotWindowProps) {
  const scrollAnchorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const whatsappUrl = buildWhatsAppChatUrl(
    BUSINESS_CONFIG.defaultSupportGreeting,
  );
  const hasUserMessages = messages.some((m) => m.role === 'user');
  const showFollowUpPrompt = hasUserMessages && !isLoading && !showQuestionList;

  // Auto-scroll smoothly to latest message, follow-up actions, or question list
  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages, isLoading, showQuestionList, shouldReduceMotion]);

  // Focus message input when chat window opens
  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenWhatsAppFollowUp = () => {
    if (!whatsappUrl) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.section
      role="dialog"
      aria-label="Track My Kid AI Assistant"
      aria-modal="false"
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 20, scale: 0.94 }
      }
      animate={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 16, scale: 0.94 }
      }
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'bottom right' }}
      className="fixed bottom-4 right-4 z-50 flex h-[min(600px,calc(100dvh-2rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[22px] border border-[#142B4D]/12 bg-[#F4F7FB] shadow-[0_24px_56px_-12px_rgba(20,43,77,0.32)] sm:bottom-6 sm:right-6 sm:h-[min(610px,calc(100vh-5.5rem))] sm:w-[400px]"
    >
      {/* Top Branded Header */}
      <ChatbotHeader
        onMinimize={onMinimize}
        onClose={onClose}
        onClear={onClearConversation}
        canClear={hasUserMessages}
      />

      {/* Scrollable Conversation Area */}
      <div className="flex-1 space-y-3.5 overflow-y-auto px-3.5 py-4">
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            onGoToWaitlist={onGoToWaitlist}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}

        <AnimatePresence>
          {isLoading && (
            <TypingIndicator shouldReduceMotion={shouldReduceMotion} />
          )}
        </AnimatePresence>

        {/* Follow-up prompt after every answer */}
        {showFollowUpPrompt && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-[#3478F6]/15 bg-white p-3 shadow-2xs"
          >
            <p className="text-[12px] font-bold text-[#172B45]">
              Would you like to know anything else?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onShowQuestions}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#3478F6]/25 bg-[#F4F7FB] px-3 py-1.5 text-[11.5px] font-semibold text-[#172B45] transition hover:border-[#3478F6] hover:bg-[#3478F6]/5 hover:text-[#3478F6]"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#3478F6]" />
                <span>Ask another question</span>
              </button>

              <button
                type="button"
                disabled={!whatsappUrl}
                title={
                  whatsappUrl
                    ? 'Chat with Track My Kid on WhatsApp'
                    : 'WhatsApp number not configured yet'
                }
                onClick={handleOpenWhatsAppFollowUp}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B4D] px-3 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#1E3F70] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
              >
                <MessageCircle
                  className={`h-3.5 w-3.5 ${
                    whatsappUrl ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                />
                <span>Something else? Chat on WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Interactive Question List */}
        {showQuestionList && !isLoading && (
          <SuggestedQuestions
            onSelect={onSelectFaq}
            disabled={isLoading}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}

        {/* Final WhatsApp Human Support Section */}
        <WhatsAppSupportCard />

        <div ref={scrollAnchorRef} className="h-1" />
      </div>

      {/* Message Input Area */}
      <ChatInput
        value={inputValue}
        onChange={onInputChange}
        onSend={onSendMessage}
        isLoading={isLoading}
        inputRef={inputRef}
      />
    </motion.section>
  );
}
