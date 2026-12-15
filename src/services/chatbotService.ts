import type { ChatApiResponse, ChatRequestMessage } from '@/types/chatbot';

export type ChatbotErrorCode =
  | 'AI_NOT_CONFIGURED'
  | 'RATE_LIMITED'
  | 'AI_UNAVAILABLE'
  | 'INVALID_REQUEST'
  | 'NETWORK_ERROR';

export class ChatbotServiceError extends Error {
  readonly code: ChatbotErrorCode;

  constructor(message: string, code: ChatbotErrorCode) {
    super(message);
    this.name = 'ChatbotServiceError';
    this.code = code;
  }
}

function resolveChatEndpoint(): string {
  const customUrl = import.meta.env.VITE_CHATBOT_API_URL?.trim();
  if (customUrl) {
    return customUrl;
  }

  const projectId =
    import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || 'track-my-kid-dae5b';

  return `https://us-central1-${projectId}.cloudfunctions.net/chatAssistant`;
}

export async function sendChatMessage(
  messages: ChatRequestMessage[],
  signal?: AbortSignal,
): Promise<ChatApiResponse> {
  const endpoint = resolveChatEndpoint();

  const timeoutController = new AbortController();
  const timeoutId = window.setTimeout(() => timeoutController.abort(), 22_000);

  const combinedSignal = signal
    ? AbortSignal.any([signal, timeoutController.signal])
    : timeoutController.signal;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
      signal: combinedSignal,
    });

    const data = (await response.json().catch(() => null)) as
      | (ChatApiResponse & { error?: string; code?: ChatbotErrorCode })
      | null;

    if (!response.ok) {
      const code = data?.code ?? 'AI_UNAVAILABLE';
      const fallbackMessage =
        response.status === 404 || response.status === 503
          ? 'Our live AI backend is not deployed or configured yet. Please explore the website or join the waitlist for updates.'
          : response.status === 429
            ? 'You are sending messages too quickly. Please wait a moment and try again.'
            : 'Our AI assistant is temporarily unavailable. Please try again in a moment or join our waitlist.';

      throw new ChatbotServiceError(data?.error || fallbackMessage, code);
    }

    if (!data?.reply) {
      throw new ChatbotServiceError(
        'Received an empty response from the assistant. Please try again.',
        'AI_UNAVAILABLE',
      );
    }

    return {
      reply: data.reply,
      showWaitlistCta: Boolean(data.showWaitlistCta),
      showWhatsAppCta: Boolean(data.showWhatsAppCta),
    };
  } catch (error) {
    if (error instanceof ChatbotServiceError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ChatbotServiceError(
        'The assistant took too long to respond. Please check your connection and try again.',
        'NETWORK_ERROR',
      );
    }

    throw new ChatbotServiceError(
      'Unable to reach the Track My Kid AI Assistant service right now. Please try again shortly or join our waitlist.',
      'NETWORK_ERROR',
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}
