import type { Language } from '@/lib/types';
import { ChatClient } from './ChatClient';

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang = 'azerbaijani' } = await searchParams;
  const validLang = ['english', 'azerbaijani', 'turkish', 'russian'].includes(lang)
    ? (lang as Language)
    : 'azerbaijani';

  return <ChatClient language={validLang} />;
}
