const DEFAULT_WHATSAPP_BUSINESS_NUMBER = '94763109303';
const DEFAULT_WAITLIST_EMAIL = 'rashminishadini2002@gmail.com';

const configuredNumber = (
  import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER ||
  DEFAULT_WHATSAPP_BUSINESS_NUMBER
)
  .trim()
  .replace(/[^0-9]/g, '');

const configuredEmail = (
  import.meta.env.VITE_WAITLIST_EMAIL || DEFAULT_WAITLIST_EMAIL
).trim();
const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredEmail);

export const BUSINESS_CONFIG = {
  brandName: 'Track My Kid',
  whatsappBusinessNumber: configuredNumber,
  isWhatsAppConfigured: Boolean(
    configuredNumber && configuredNumber.length >= 9,
  ),
  waitlistEmail: isEmailValid ? configuredEmail : '',
  isWaitlistEmailConfigured: isEmailValid,
  defaultSupportGreeting:
    'Hi Track My Kid team! 👋 I have another question about Track My Kid. Could someone please help me?',
} as const;
