import {
  BusFront,
  CalendarClock,
  CreditCard,
  HelpCircle,
  MailPlus,
  MapPin,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon: LucideIcon;
  showWaitlistCta?: boolean;
  keywords: string[];
}

export const CHATBOT_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'launch',
    question: 'When will Track My Kid launch?',
    answer:
      "Track My Kid is currently being prepared for launch! 🎉 We haven't announced an official launch date yet. Join our waitlist to be among the first to receive updates when we're ready.",
    icon: CalendarClock,
    showWaitlistCta: true,
    keywords: ['launch', 'release', 'when', 'date', 'available', 'coming soon'],
  },
  {
    id: 'what-is',
    question: 'What is Track My Kid?',
    answer:
      'Track My Kid is a school bus child tracking system designed to connect parents, drivers and attendants through a smarter school transportation experience. It helps improve journey visibility, communication and coordination.',
    icon: HelpCircle,
    keywords: ['what is', 'about', 'track my kid', 'explain', 'overview', 'purpose'],
  },
  {
    id: 'parent-features',
    question: 'What features are available for parents?',
    answer:
      "The Parent App is designed to help parents stay informed about their child's school transportation journey. It includes live bus tracking, child information, journey status, boarding and drop-off updates, journey history, notifications and emergency alerts.",
    icon: Users,
    keywords: ['parent', 'parents', 'family', 'families', 'mother', 'father'],
  },
  {
    id: 'driver-features',
    question: 'What features are available for drivers?',
    answer:
      'The Driver & Attendant App helps manage daily transportation activities. It includes assigned trips, route information, student information, boarding and drop-off confirmations, GPS location sharing, alerts and emergency-related features.',
    icon: BusFront,
    keywords: ['driver', 'drivers', 'attendant', 'attendants', 'bus', 'vehicle'],
  },
  {
    id: 'live-tracking',
    question: 'How does live bus tracking work?',
    answer:
      'The Driver & Attendant App shares relevant bus location updates. Parents can view the available bus location and journey information through the Parent App, helping them stay informed during the school journey.',
    icon: MapPin,
    keywords: ['live', 'track', 'tracking', 'gps', 'location', 'map', 'bus location'],
  },
  {
    id: 'pricing',
    question: 'Is Track My Kid free?',
    answer:
      "Our pricing details haven't been officially announced yet. We'll share confirmed pricing information when it becomes available.",
    icon: CreditCard,
    keywords: ['free', 'price', 'pricing', 'cost', 'fee', 'pay', 'subscription'],
  },
  {
    id: 'waitlist',
    question: 'How can I join the waitlist?',
    answer:
      "You can express your interest by clicking the Join the Waitlist button on our website. We'd love to keep you updated about the upcoming Track My Kid launch! ❤️",
    icon: MailPlus,
    showWaitlistCta: true,
    keywords: ['waitlist', 'join', 'register', 'sign up', 'notify', 'early access'],
  },
];

export const UNMATCHED_FAQ_ANSWER =
  'I can answer any of the common Track My Kid questions above. If you have another question, tap "Chat on WhatsApp" below to speak directly with a real member of our team!';

export function findMatchingFaqItem(input: string): FaqItem | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  const exact = CHATBOT_FAQ_ITEMS.find(
    (item) => item.question.toLowerCase() === normalized,
  );
  if (exact) return exact;

  // Score keyword matches when a visitor types freely in the input box
  let bestMatch: FaqItem | null = null;
  let bestScore = 0;

  for (const item of CHATBOT_FAQ_ITEMS) {
    let score = 0;
    for (const keyword of item.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.includes(' ') ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}
