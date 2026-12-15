export type ChatRole = 'user' | 'assistant';

export interface ChatMessageItem {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
  showWaitlistCta?: boolean;
  showWhatsAppCta?: boolean;
}

export interface ChatRequestMessage {
  role: ChatRole;
  content: string;
}

export interface ChatApiResponse {
  reply: string;
  showWaitlistCta?: boolean;
  showWhatsAppCta?: boolean;
}
