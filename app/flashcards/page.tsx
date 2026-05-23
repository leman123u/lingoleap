import type { Language, WordLevel } from '@/lib/types';
import { DECKS } from '@/lib/vocabulary';
import { FlashcardClient } from './FlashcardClient';

const VALID_LEVELS: WordLevel[] = ['beginner', 'intermediate', 'advanced'];

export default async function FlashcardsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; deck?: string; level?: string }>;
}) {
  const { lang = 'azerbaijani', deck = 'greetings', level } = await searchParams;
  const validLang = ['english', 'azerbaijani', 'turkish', 'russian'].includes(lang)
    ? (lang as Language)
    : 'azerbaijani';
  const validDeck = DECKS.find(d => d.id === deck)?.id ?? 'greetings';
  const validLevel = VALID_LEVELS.includes(level as WordLevel) ? (level as WordLevel) : undefined;

  return <FlashcardClient language={validLang} deckId={validDeck} allDecks={DECKS} level={validLevel} />;
}
