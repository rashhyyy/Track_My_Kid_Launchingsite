import { ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';
import { buildWhatsAppChatUrl } from '@/lib/whatsapp';

export function WhatsAppSupportCard() {
  const whatsappUrl = buildWhatsAppChatUrl(
    BUSINESS_CONFIG.defaultSupportGreeting,
  );
  const isConfigured = Boolean(whatsappUrl);

  const handleOpenWhatsApp = () => {
    if (!whatsappUrl) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <MessageCircle className="h-4 w-4" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-bold text-[#172B45]">
            Something else?
          </p>
          <p className="mt-0.5 text-[11.5px] leading-snug text-[#66758A]">
            Have another question? Ask us on WhatsApp. A real member of the
            Track My Kid team will be happy to help.
          </p>

          <button
            type="button"
            disabled={!isConfigured}
            onClick={handleOpenWhatsApp}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-[#142B4D] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-2xs transition hover:bg-[#1E3F70] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            <MessageCircle
              className={`h-3.5 w-3.5 ${
                isConfigured ? 'text-emerald-400' : 'text-slate-400'
              }`}
            />
            <span>Chat on WhatsApp</span>
            <ExternalLink className="h-3 w-3 opacity-80" />
          </button>

          {!isConfigured && (
            <p className="mt-2 text-[10.5px] leading-snug text-[#66758A]">
              WhatsApp support is disabled until the official{' '}
              <code className="rounded bg-[#F4F7FB] px-1 py-0.5 text-[10px] text-[#172B45]">
                VITE_WHATSAPP_BUSINESS_NUMBER
              </code>{' '}
              is configured.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
