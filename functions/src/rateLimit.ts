export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

const MAX_MESSAGES = 16;
const MAX_MESSAGE_LENGTH = 900;

interface RateEntry {
  timestamps: number[];
}

const ipBuckets = new Map<string, RateEntry>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 15;

export function checkRateLimit(clientIp: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const key = clientIp || 'unknown';
  const entry = ipBuckets.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (entry.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = entry.timestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000),
    );
    ipBuckets.set(key, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  ipBuckets.set(key, entry);

  // Prevent unbounded memory growth across warm instances
  if (ipBuckets.size > 1000) {
    for (const [bucketKey, value] of ipBuckets.entries()) {
      if (value.timestamps.every((ts) => now - ts >= WINDOW_MS)) {
        ipBuckets.delete(bucketKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function validateChatPayload(body: unknown): {
  valid: boolean;
  messages?: ChatTurn[];
  error?: string;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid JSON request body.' };
  }

  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { valid: false, error: 'Conversation messages are required.' };
  }

  if (rawMessages.length > MAX_MESSAGES) {
    return {
      valid: false,
      error: `Conversation history exceeds ${MAX_MESSAGES} turns.`,
    };
  }

  const sanitized: ChatTurn[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== 'object') {
      return { valid: false, error: 'Malformed message entry.' };
    }
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== 'user' && role !== 'assistant') {
      return { valid: false, error: 'Invalid message role.' };
    }
    if (typeof content !== 'string') {
      return { valid: false, error: 'Message content must be a string.' };
    }
    const trimmed = content.trim();
    if (!trimmed) {
      return { valid: false, error: 'Empty messages are not allowed.' };
    }
    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return {
        valid: false,
        error: `Message exceeds ${MAX_MESSAGE_LENGTH} characters.`,
      };
    }
    sanitized.push({ role, content: trimmed });
  }

  if (sanitized[sanitized.length - 1]?.role !== 'user') {
    return { valid: false, error: 'Last message must originate from user.' };
  }

  return { valid: true, messages: sanitized };
}
