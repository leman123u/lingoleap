import type { Language } from '@/lib/types';
import { DECKS, generateQuizQuestions } from '@/lib/vocabulary';
import { QuizClient } from './QuizClient';

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; deck?: string }>;
}) {
  const { lang = 'azerbaijani', deck = 'greetings' } = await searchParams;
  const validLang = ['english', 'azerbaijani', 'turkish', 'russian'].includes(lang)
    ? (lang as Language)
    : 'azerbaijani';
  const targetDeck = DECKS.find(d => d.id === deck) ?? DECKS[0];
  const questions = generateQuizQuestions(targetDeck, 'english', validLang, Math.min(10, targetDeck.words.length));

  return (
    <QuizClient
      questions={questions}
      language={validLang}
      deckId={targetDeck.id}
      deckName={targetDeck.name}
      allDecks={DECKS}
    />
  );
}
