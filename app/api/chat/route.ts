import Anthropic from '@anthropic-ai/sdk';
import type { MessageParam } from '@anthropic-ai/sdk/resources/messages/messages';
import { NextRequest } from 'next/server';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: NextRequest) {
  const { messages, language, nativeLanguage } = (await request.json()) as {
    messages: MessageParam[];
    language: string;
    nativeLanguage: string;
  };

  const systemPrompt = `You are a friendly, encouraging language tutor helping a ${nativeLanguage} speaker learn ${language}.
Keep your responses short and conversational (2-4 sentences max).
Correct mistakes gently by modeling the correct form rather than pointing out errors directly.
Always respond in ${language} first, then provide the ${nativeLanguage} translation in parentheses on a new line.
After each reply, add one short vocabulary tip or practice suggestion.`;

  const stream = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 512,
    system: systemPrompt,
    messages,
    stream: true,
  });

  const readable = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
        if (event.type === 'message_stop') {
          controller.close();
        }
      }
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
}
