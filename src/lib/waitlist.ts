import { BUSINESS_CONFIG } from '@/config/business';
import { buildWhatsAppChatUrl, normalizeWhatsAppNumber } from '@/lib/whatsapp';
import type { WaitlistFormValues } from '@/schemas/waitlistSchema';

export const WAITLIST_EMAIL_SUBJECT =
  'Track My Kid – Pre-Launch Waitlist Registration';

export function buildWaitlistWhatsAppMessage(values: WaitlistFormValues): string {
  const formattedName = values.fullName.trim();
  const formattedPhone = values.whatsappNumber.trim()
    ? normalizeWhatsAppNumber(values.whatsappNumber)
    : 'Not provided';
  const formattedEmail = values.email.trim() || 'Not provided';

  return [
    'Hello Track My Kid Team! 👋',
    '',
    'I would love to join the Track My Kid pre-launch waitlist.',
    '',
    'My details:',
    '',
    `Name: ${formattedName}`,
    `WhatsApp Number: ${formattedPhone}`,
    `Email: ${formattedEmail}`,
    `Interested As: ${values.interestedAs}`,
    '',
    'Please keep me updated about the launch and availability of Track My Kid.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildWaitlistEmailBody(values: WaitlistFormValues): string {
  const formattedName = values.fullName.trim();
  const formattedEmail = values.email.trim() || 'Not provided';
  const formattedPhone = values.whatsappNumber.trim()
    ? normalizeWhatsAppNumber(values.whatsappNumber)
    : 'Not provided';

  return [
    'Hello Track My Kid Team,',
    '',
    'I would like to join the Track My Kid pre-launch waitlist.',
    '',
    'My details:',
    '',
    `Name: ${formattedName}`,
    `Email: ${formattedEmail}`,
    `WhatsApp Number: ${formattedPhone}`,
    `Interested As: ${values.interestedAs}`,
    '',
    'Please keep me informed about the launch and availability of Track My Kid.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildWaitlistWhatsAppUrl(
  values: WaitlistFormValues,
): string | null {
  return buildWhatsAppChatUrl(buildWaitlistWhatsAppMessage(values));
}

export function buildWaitlistMailtoUrl(
  values: WaitlistFormValues,
): string | null {
  if (!BUSINESS_CONFIG.isWaitlistEmailConfigured) {
    return null;
  }

  const subject = encodeURIComponent(WAITLIST_EMAIL_SUBJECT);
  const body = encodeURIComponent(buildWaitlistEmailBody(values));

  return `mailto:${BUSINESS_CONFIG.waitlistEmail}?subject=${subject}&body=${body}`;
}
