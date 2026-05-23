'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { ChatMessage, Language } from '@/lib/types';
import { awardXP } from '@/lib/storage';
import { XP_REWARDS } from '@/lib/xp';
import { ChatBubble } from '@/components/ChatBubble';
import { StreamingText } from '@/components/StreamingText';
import { LANGUAGE_META } from '@/components/LanguageFlag';

interface ChatClientProps {
  language: Language;
}

const STARTER_PROMPTS: Record<Language, string[]> = {
  azerbaijani: ['Salam! Mənə özünü tanıt.', 'Azərbaycanca öyrənmək istəyirəm.', 'Ən çox işlənən sözlər hansılardır?'],
  turkish:     ['Merhaba! Bana kendini tanıt.', 'Türkçe öğrenmek istiyorum.', 'En sık kullanılan kelimeler hangileri?'],
  russian:     ['Привет! Расскажи о себе.', 'Я хочу учить русский язык.', 'Какие слова самые важные?'],
  english:     ['Hello! Tell me about yourself.', 'I want to practice English.', 'What are the most useful phrases?'],
};

export function ChatClient({ language }: ChatClientProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [sessionXP, setSessionXP] = useState(0);
  const [selectedLang, setSelectedLang] = useState<Language>(language);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const langMeta = LANGUAGE_META[selectedLang];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  async function sendMessage(text: string) {
    if (!text.trim() || isStreaming) return;
    const userMessage: ChatMessage = { role: 'user', content: text };
    const updated = [...messages, userMessage];
    setMessages(updated);
    setInput('');
    setIsStreaming(true);
    setStreamingContent('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updated,
          language: langMeta.label.toLowerCase(),
          nativeLanguage: 'English',
        }),
      });

      if (!response.body) throw new Error('No response body');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setStreamingContent(accumulated);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: accumulated }]);
      setStreamingContent('');
      awardXP(selectedLang, XP_REWARDS.chatMessage);
      setSessionXP(s => s + XP_REWARDS.chatMessage);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
      setStreamingContent('');
    } finally {
      setIsStreaming(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <div className="flex flex-col h-screen md:h-[calc(100vh)] max-w-xl mx-auto">
      {/* Header */}
      <div className="flex-shrink-0 bg-surface-container-low border-b border-outline-variant/20 px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>arrow_back</span>
        </Link>
        <div className="flex-1">
          <h1 className="font-bold font-headline text-on-surface">AI Language Tutor</h1>
          <p className="text-xs text-on-surface-variant font-body">Practicing {langMeta.flag} {langMeta.label}</p>
        </div>
        {/* Language switcher */}
        <div className="flex gap-1">
          {(['azerbaijani', 'turkish', 'russian', 'english'] as Language[]).map(lang => (
            <button
              key={lang}
              onClick={() => { setSelectedLang(lang); setMessages([]); }}
              className={`text-lg transition-all rounded-lg p-0.5 ${
                lang === selectedLang ? 'opacity-100 bg-primary-container/15' : 'opacity-30 hover:opacity-60'
              }`}
              title={LANGUAGE_META[lang].label}
            >
              {LANGUAGE_META[lang].flag}
            </button>
          ))}
        </div>
        {sessionXP > 0 && (
          <span className="text-xs font-semibold text-primary font-body">+{sessionXP} XP</span>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 bg-background">
        {messages.length === 0 && !isStreaming && (
          <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
            <div className="text-5xl">{langMeta.flag}</div>
            <div>
              <p className="font-bold font-headline text-on-surface text-lg">Chat with your AI tutor</p>
              <p className="text-on-surface-variant text-sm mt-1 font-body">Practice {langMeta.label} conversation</p>
            </div>
            <div className="flex flex-col gap-2 w-full max-w-xs">
              {STARTER_PROMPTS[selectedLang].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="bg-surface-container border border-outline-variant/25 rounded-xl px-4 py-2.5 text-sm text-on-surface-variant font-body text-left hover:border-primary-container/40 hover:text-on-surface transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <ChatBubble key={i} role={msg.role} content={msg.content} />
        ))}

        {isStreaming && streamingContent && (
          <div className="flex justify-start mb-3">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1 font-body">
              AI
            </div>
            <div className="max-w-[75%] px-4 py-3 rounded-2xl rounded-bl-sm text-sm leading-relaxed bg-surface-container border border-outline-variant/25 text-on-surface font-body">
              <StreamingText text={streamingContent} isStreaming={true} />
            </div>
          </div>
        )}

        {isStreaming && !streamingContent && (
          <div className="flex justify-start mb-3">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 font-body">
              AI
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-surface-container border border-outline-variant/25">
              <span className="flex gap-1">
                <span className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 bg-surface-container-low border-t border-outline-variant/20 px-4 py-3 flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Type in ${langMeta.label} or English...`}
          disabled={isStreaming}
          className="flex-1 bg-surface-container border border-outline-variant/25 rounded-xl px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant font-body focus:outline-none focus:border-primary-container/50 disabled:opacity-50 transition-colors"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isStreaming}
          className="bg-primary-container text-white font-semibold px-4 py-2.5 rounded-xl btn-primary disabled:opacity-40 disabled:cursor-not-allowed font-body"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
        </button>
      </div>
    </div>
  );
}
