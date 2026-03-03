import { ChatMessage } from '@/types/chat.types';

/**
 * Keep only recent messages (context trimming)
 */
export function trimChatHistory(
  messages: ChatMessage[],
  limit = 5,
): ChatMessage[] {
  return messages.slice(-limit);
}

/**
 * Remove empty messages
 */
export function sanitizeMessages(messages: ChatMessage[]): ChatMessage[] {
  return messages.filter((m) => m.content?.trim().length > 0);
}
