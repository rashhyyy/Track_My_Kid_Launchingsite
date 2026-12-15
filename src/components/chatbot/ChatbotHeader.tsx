import { Bot, Minus, RotateCcw, X } from 'lucide-react';

interface ChatbotHeaderProps {
  onMinimize: () => void;
  onClose: () => void;
  onClear: () => void;
  canClear: boolean;
}

export function ChatbotHeader({
  onMinimize,
  onClose,
  onClear,
  canClear,
}: ChatbotHeaderProps) {
  return (
    <div className="relative flex items-center justify-between gap-2 bg-gradient-to-r from-[#142B4D] via-[#1A3966] to-[#234C87] px-4 py-3.5 text-white">
      <div className="flex min-w-0 items-center gap-3">
        {/* Assistant Avatar with Online Indicator */}
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur-xs">
          <Bot className="h-5 w-5 text-[#5B91FF]" />
          <span
            title="Online"
            className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#142B4D] bg-emerald-400"
          />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-[14px] font-bold tracking-tight text-white">
              Track My Kid AI Assistant
            </h2>
          </div>
          <p className="truncate text-[11.5px] font-medium text-blue-100/85">
            Your School Transportation Guide
          </p>
        </div>
      </div>

      {/* Controls: Clear, Minimize, Close */}
      <div className="flex shrink-0 items-center gap-1">
        {canClear && (
          <button
            type="button"
            onClick={onClear}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-blue-100/80 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91FF]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onMinimize}
          title="Minimize assistant"
          aria-label="Minimize assistant"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-blue-100/80 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91FF]"
        >
          <Minus className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onClose}
          title="Close assistant"
          aria-label="Close assistant"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-blue-100/80 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B91FF]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
