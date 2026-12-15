import { useRef, type FormEvent, type KeyboardEvent } from 'react';
import { Loader2, Send, ShieldCheck } from 'lucide-react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
  inputRef?: React.RefObject<HTMLTextAreaElement>;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  isLoading,
  inputRef,
}: ChatInputProps) {
  const localRef = useRef<HTMLTextAreaElement>(null);
  const resolvedRef = inputRef ?? localRef;
  const trimmedEmpty = !value.trim();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trimmedEmpty || isLoading) return;
    onSend();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!trimmedEmpty && !isLoading) {
        onSend();
      }
    }
  };

  return (
    <div className="border-t border-slate-200/80 bg-white px-3.5 pb-3 pt-2.5">
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-1.5 transition-colors focus-within:border-[#3478F6] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#3478F6]/15"
      >
        <textarea
          ref={resolvedRef}
          rows={1}
          value={value}
          maxLength={900}
          disabled={isLoading}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about Track My Kid..."
          aria-label="Message Track My Kid AI Assistant"
          className="max-h-24 min-h-[38px] flex-1 resize-none bg-transparent px-2.5 py-2 text-[13px] leading-snug text-[#172B45] placeholder:text-[#66758A] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={trimmedEmpty || isLoading}
          aria-label="Send message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3478F6] text-white shadow-2xs transition hover:bg-[#2563EB] active:scale-[0.96] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-white/80"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </form>

      <div className="mt-2 flex items-center justify-center gap-1.5 text-center text-[10.5px] text-[#66758A]">
        <ShieldCheck className="h-3 w-3 shrink-0 text-[#3478F6]" />
        <span>Instant Track My Kid guide · Team help on WhatsApp</span>
      </div>
    </div>
  );
}
