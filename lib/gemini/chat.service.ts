import { ai } from './client';
import { trimChatHistory, sanitizeMessages } from './token.utils';
import { ChatMessage } from '@/types/chat.types';

const MAX_CONTEXT_MESSAGES = 5;
const MAX_OUTPUT_TOKENS = 300;

function toGeminiFormat(messages: ChatMessage[]) {
  return messages.map((m) => ({
    role: m.role,
    parts: [{ text: m.content }],
  }));
}

export async function generateChatResponse(chatHistory: ChatMessage[]) {
  const optimizedMessages = trimChatHistory(
    sanitizeMessages(chatHistory),
    MAX_CONTEXT_MESSAGES,
  );
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: toGeminiFormat(optimizedMessages),
    config: {
      maxOutputTokens: MAX_OUTPUT_TOKENS,
    },
  });

  return response.text || '';
}
