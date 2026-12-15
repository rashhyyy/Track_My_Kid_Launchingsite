import { BUSINESS_CONFIG } from '@/config/business';

/**
 * Normalizes Sri Lankan local numbers (e.g. 0771234567 -> 94771234567)
 * and international numbers (stripping spaces, dashes, and leading +).
 */
export function normalizeWhatsAppNumber(rawInput: string): string {
  const cleaned = rawInput.trim().replace(/[^\d+]/g, '');

  if (cleaned.startsWith('+')) {
    return cleaned.slice(1).replace(/\D/g, '');
  }

  const digits = cleaned.replace(/\D/g, '');

  if (digits.startsWith('00')) {
    return digits.slice(2);
  }

  // Convert local Sri Lankan mobile format (0XXXXXXXXX) to 94XXXXXXXXX without duplicating 94
  if (digits.startsWith('0') && digits.length === 10) {
    return `94${digits.slice(1)}`;
  }

  return digits;
}

export function buildWhatsAppChatUrl(prefilledMessage: string): string | null {
  if (!BUSINESS_CONFIG.isWhatsAppConfigured) {
    return null;
  }

  const normalizedBusiness = normalizeWhatsAppNumber(
    BUSINESS_CONFIG.whatsappBusinessNumber,
  );

  if (!normalizedBusiness || normalizedBusiness.length < 9) {
    return null;
  }

  return `https://wa.me/${normalizedBusiness}?text=${encodeURIComponent(
    prefilledMessage,
  )}`;
}
