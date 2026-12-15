import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import * as logger from 'firebase-functions/logger';
import { TRACK_MY_KID_SYSTEM_PROMPT } from './systemPrompt';
import {
  checkRateLimit,
  validateChatPayload,
  type ChatTurn,
} from './rateLimit';

const geminiApiKey = defineSecret('GEMINI_API_KEY');

const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'https://track-my-kid-dae5b.web.app',
  'https://track-my-kid-dae5b.firebaseapp.com',
];

function shouldOfferWaitlistCta(userText: string, replyText: string): boolean {
  const combined = `${userText} ${replyText}`.toLowerCase();
  return /waitlist|launch|early access|sign up|notify|release|coming soon|join|free|price|pricing|cost/.test(
    combined,
  );
}

function shouldOfferWhatsAppCta(userText: string, replyText: string): boolean {
  const combined = `${userText} ${replyText}`.toLowerCase();
  return /whatsapp|human|support|contact|speak|talk|team|operator|school representative/.test(
    combined,
  );
}

async function callGeminiModel(
  apiKey: string,
  history: ChatTurn[],
): Promise<string> {
  const contents = history.map((turn) => ({
    role: turn.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: turn.content }],
  }));

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey,
  )}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: TRACK_MY_KID_SYSTEM_PROMPT }],
      },
      contents,
      generationConfig: {
        temperature: 0.45,
        topP: 0.9,
        maxOutputTokens: 450,
      },
    }),
  });

  if (!response.ok) {
    const errorStatus = response.status;
    throw new Error(`LLM upstream returned HTTP ${errorStatus}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const reply = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim();

  if (!reply) {
    throw new Error('Empty response received from AI model');
  }

  return reply;
}

export const chatAssistant = onRequest(
  {
    region: 'us-central1',
    secrets: [geminiApiKey],
    cors: ALLOWED_ORIGINS,
    timeoutSeconds: 30,
    memory: '256MiB',
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({
        error: 'Method not allowed. Use POST.',
        code: 'METHOD_NOT_ALLOWED',
      });
      return;
    }

    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)
        ?.split(',')[0]
        ?.trim() ||
      req.ip ||
      'unknown';

    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      res.status(429).json({
        error:
          'You are sending messages too quickly. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
      return;
    }

    const validation = validateChatPayload(req.body);
    if (!validation.valid || !validation.messages) {
      res.status(400).json({
        error: validation.error || 'Invalid request payload.',
        code: 'INVALID_REQUEST',
      });
      return;
    }

    const apiKey = geminiApiKey.value()?.trim();
    if (!apiKey) {
      logger.error('GEMINI_API_KEY secret is not configured.');
      res.status(503).json({
        error:
          'The AI assistant service is not configured yet. Please join the waitlist or explore our website pages.',
        code: 'AI_NOT_CONFIGURED',
      });
      return;
    }

    try {
      const reply = await callGeminiModel(apiKey, validation.messages);
      const latestUserMessage =
        validation.messages[validation.messages.length - 1]?.content ?? '';
      const showWaitlistCta = shouldOfferWaitlistCta(latestUserMessage, reply);
      const showWhatsAppCta = shouldOfferWhatsAppCta(latestUserMessage, reply);

      res.status(200).json({
        reply,
        showWaitlistCta,
        showWhatsAppCta,
      });
    } catch (error) {
      logger.error('Failed to generate assistant response', {
        message: error instanceof Error ? error.message : 'Unknown error',
      });
      res.status(502).json({
        error:
          'Our AI assistant is temporarily unavailable. Please try again in a moment.',
        code: 'AI_UNAVAILABLE',
      });
    }
  },
);
