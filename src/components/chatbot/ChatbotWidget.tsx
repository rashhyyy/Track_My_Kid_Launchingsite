import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  findMatchingFaqItem,
  UNMATCHED_FAQ_ANSWER,
  type FaqItem,
} from '@/data/chatbotFaq';
import type { ChatMessageItem } from '@/types/chatbot';
import { ChatbotLauncher } from './ChatbotLauncher';
import { ChatbotWindow } from './ChatbotWindow';

const WELCOME_MESSAGE =
  "Hi there! 👋 Welcome to Track My Kid!\n\nI'm here to help you learn about our school transportation system. What would you like to know?";

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createInitialMessages(): ChatMessageItem[] {
  return [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: WELCOME_MESSAGE,
      timestamp: formatCurrentTime(),
    },
  ];
}

export function ChatbotWidget() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>(() =>
    createInitialMessages(),
  );
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showQuestionList, setShowQuestionList] = useState(true);
  const replyTimerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearPendingTimer();
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setHasOpenedOnce(true);
  };

  const handleMinimize = () => {
    setIsOpen(false);
    setIsMinimized(true);
  };

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
  }, []);

  const handleClearConversation = () => {
    clearPendingTimer();
    setIsLoading(false);
    setMessages(createInitialMessages());
    setInputValue('');
    setShowQuestionList(true);
  };

  // Allow Escape key to close the open chat window
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  const handleGoToWaitlist = () => {
    handleMinimize();

    if (location.pathname === '/') {
      const waitlistEl = document.getElementById('waitlist');
      if (waitlistEl) {
        waitlistEl.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
        return;
      }
    }

    navigate('/#waitlist');
  };

  const appendFaqTurn = (
    questionText: string,
    answerText: string,
    showWaitlistCta?: boolean,
  ) => {
    if (isLoading) return;

    const userMessage: ChatMessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: questionText,
      timestamp: formatCurrentTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setShowQuestionList(false);

    const deliverReply = () => {
      const assistantMessage: ChatMessageItem = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: answerText,
        timestamp: formatCurrentTime(),
        showWaitlistCta,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
      replyTimerRef.current = null;
    };

    if (shouldReduceMotion) {
      deliverReply();
      return;
    }

    setIsLoading(true);
    replyTimerRef.current = window.setTimeout(deliverReply, 220);
  };

  const handleSelectFaq = (item: FaqItem) => {
    appendFaqTurn(item.question, item.answer, item.showWaitlistCta);
  };

  const handleSendMessage = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;
    setInputValue('');

    const matched = findMatchingFaqItem(trimmed);
    if (matched) {
      appendFaqTurn(trimmed, matched.answer, matched.showWaitlistCta);
      return;
    }

    appendFaqTurn(trimmed, UNMATCHED_FAQ_ANSWER, false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <ChatbotWindow
            key="chatbot-window"
            messages={messages}
            inputValue={inputValue}
            isLoading={isLoading}
            showQuestionList={showQuestionList}
            onInputChange={setInputValue}
            onSelectFaq={handleSelectFaq}
            onSendMessage={handleSendMessage}
            onShowQuestions={() => setShowQuestionList(true)}
            onClearConversation={handleClearConversation}
            onMinimize={handleMinimize}
            onClose={handleClose}
            onGoToWaitlist={handleGoToWaitlist}
            shouldReduceMotion={shouldReduceMotion}
          />
        ) : (
          <ChatbotLauncher
            key="chatbot-launcher"
            onClick={handleOpen}
            hasUnreadIndicator={!hasOpenedOnce}
            isMinimized={isMinimized}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
