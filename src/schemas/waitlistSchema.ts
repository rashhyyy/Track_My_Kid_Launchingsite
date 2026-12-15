import { z } from 'zod';
import { normalizeWhatsAppNumber } from '@/lib/whatsapp';

export const INTERESTED_AS_OPTIONS = [
  'Parent',
  'Driver / Attendant',
  'School Representative',
  'Transportation Provider',
  'Other',
] as const;

export type InterestedAsRole = (typeof INTERESTED_AS_OPTIONS)[number];
export type WaitlistContactMethod = 'whatsapp' | 'email';

export function isValidInternationalOrSriLankaPhone(raw: string): boolean {
  const normalized = normalizeWhatsAppNumber(raw);
  // International E.164 digit length without '+' is 9 to 15 digits;
  // Sri Lankan local numbers (0771234567) normalize to 11 digits (94771234567).
  if (!/^\d{9,15}$/.test(normalized)) {
    return false;
  }
  if (normalized.startsWith('94') && normalized.length !== 11) {
    return false;
  }
  return true;
}

export const waitlistBaseSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).'),
  whatsappNumber: z.string().trim(),
  email: z.string().trim(),
  interestedAs: z.enum(INTERESTED_AS_OPTIONS, {
    required_error: 'Please select how you are interested.',
  }),
});

export type WaitlistFormValues = z.infer<typeof waitlistBaseSchema>;

export function createWaitlistSchema(method: WaitlistContactMethod) {
  return waitlistBaseSchema.superRefine((data, ctx) => {
    const emailTrimmed = data.email.trim();
    const phoneTrimmed = data.whatsappNumber.trim();

    if (method === 'whatsapp') {
      if (!phoneTrimmed) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['whatsappNumber'],
          message: 'Please enter your WhatsApp number.',
        });
      } else if (!isValidInternationalOrSriLankaPhone(phoneTrimmed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['whatsappNumber'],
          message:
            'Enter a valid Sri Lankan (e.g. 0771234567) or international number.',
        });
      }

      if (emailTrimmed && !z.string().email().safeParse(emailTrimmed).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['email'],
          message: 'Please enter a valid email address.',
        });
      }
    }

    if (method === 'email') {
      if (!emailTrimmed) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['email'],
          message: 'Please enter your email address.',
        });
      } else if (!z.string().email().safeParse(emailTrimmed).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['email'],
          message: 'Please enter a valid email address.',
        });
      }

      if (phoneTrimmed && !isValidInternationalOrSriLankaPhone(phoneTrimmed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['whatsappNumber'],
          message:
            'Enter a valid Sri Lankan (e.g. 0771234567) or international number.',
        });
      }
    }
  });
}
