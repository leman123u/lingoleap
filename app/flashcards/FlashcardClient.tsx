'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Deck, Language, UserProgress, WordLevel } from '@/lib/types';
import { awardXP, getOrCreateProgress, markCardCompleted } from '@/lib/storage';
import { XP_REWARDS } from '@/lib/xp';
import { FlashCard } from '@/components/FlashCard';
import { ProgressBar } from '@/components/ProgressBar';
import { LANGUAGE_META } from '@/components/LanguageFlag';

const LEVEL_LABELS: Record<WordLevel, string> = {
  beginner:     'Beginner',
  intermediate: 'Intermediate',
  advanced:     'Advanced',
};

function filterWordsByLevel(words: Deck['words'], level: WordLevel | undefined): Deck['words'] {
  if (!level) return words;
  const filtered = words.filter(w => w.level === level);
  return filtered.length > 0 ? filtered : words;
}

interface FlashcardClientProps {
  language: Language;
  deckId: string;
  allDecks: Deck[];
  level?: WordLevel;
}

export function FlashcardClient({ language, deckId, allDecks, level }: FlashcardClientProps) {
  const router = useRouter();
  const deck = allDecks.find(d => d.id === deckId) ?? allDecks[0];
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [skipped, setSkipped] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setProgress(getOrCreateProgress());
  }, []);

  const words = filterWordsByLevel(deck.words, level);
  const currentWord = words[cardIndex];
  const langMeta = LANGUAGE_META[language];

  function handleCorrect() {
    awardXP(language, XP_REWARDS.flashcardCorrect);
    markCardCompleted(language, deck.id, currentWord.id);
    setSessionXP(s => s + XP_REWARDS.flashcardCorrect);
    setCorrect(c => c + 1);
    advance();
  }

  function handleSkip() {
    setSkipped(s => s + 1);
    advance();
  }

  function advance() {
    if (cardIndex + 1 >= words.length) {
      setDone(true);
    } else {
      setCardIndex(i => i + 1);
    }
  }

  if (!progress) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-container border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-sm mx-auto px-4 py-12 text-center">
        <span className="material-symbols-outlined text-primary-container mb-4" style={{ fontSize: '64px' }}>
          celebration
        </span>
        <h2 className="text-2xl font-bold font-headline text-on-surface mb-1">Session Complete!</h2>
        <p className="text-on-surface-variant mb-6 font-body">You finished the {deck.name} deck</p>

        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 mb-6 flex flex-col gap-3">
          {[
            { label: 'Cards reviewed', value: words.length, color: 'text-on-surface' },
            { label: 'Got it',         value: correct,       color: 'text-green-400' },
            { label: 'Again',          value: skipped,       color: 'text-error' },
          ].map(row => (
            <div key={row.label} className="flex justify-between items-center">
              <span className="text-on-surface-variant font-semibold font-body text-sm">{row.label}</span>
              <span className={`font-bold font-headline ${row.color}`}>{row.value}</span>
            </div>
          ))}
          <div className="border-t border-outline-variant/20 pt-3 flex justify-between items-center">
            <span className="text-on-surface-variant font-semibold font-body text-sm">XP earned</span>
            <span className="font-bold font-headline text-primary">+{sessionXP} XP</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => { setCardIndex(0); setDone(false); setSessionXP(0); setCorrect(0); setSkipped(0); }}
            className="w-full py-3 rounded-xl bg-primary-container text-white font-semibold font-body btn-primary"
          >
            Review again
          </button>
          <Link
            href={`/quiz?lang=${language}&deck=${deck.id}`}
            className="w-full py-3 rounded-xl bg-surface-container-high text-on-surface font-semibold font-body text-center border border-outline-variant/25 hover:border-primary-container/40 transition-colors"
          >
            Take the quiz →
          </Link>
          <Link href="/" className="text-on-surface-variant text-sm font-semibold font-body hover:text-on-surface transition-colors">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.back()} className="text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>arrow_back</span>
        </button>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-semibold font-body text-on-surface">
              {langMeta.flag} {deck.name}
            </span>
            <span className="text-xs text-on-surface-variant font-semibold font-body">
              {cardIndex + 1} / {words.length}
            </span>
          </div>
          <ProgressBar value={cardIndex} max={words.length} />
        </div>
        <div className="text-xs font-semibold text-primary bg-primary-container/10 border border-primary-container/20 px-2 py-1 rounded-full font-body">
          +{sessionXP} XP
        </div>
      </div>

      {/* Level badge */}
      {level && (
        <div className="mb-4 flex justify-center">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/20 font-body">
            {LEVEL_LABELS[level]}
          </span>
        </div>
      )}

      {/* Deck selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-none">
        {allDecks.map(d => (
          <Link
            key={d.id}
            href={`/flashcards?lang=${language}&deck=${d.id}${level ? `&level=${level}` : ''}`}
            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors font-body ${
              d.id === deck.id
                ? 'bg-primary-container text-white'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {d.name}
          </Link>
        ))}
      </div>

      {/* Language selector */}
      <div className="flex gap-2 mb-6 justify-center">
        {(['azerbaijani', 'turkish', 'russian', 'english'] as Language[]).map(lang => (
          <Link
            key={lang}
            href={`/flashcards?lang=${lang}&deck=${deck.id}${level ? `&level=${level}` : ''}`}
            className={`text-lg transition-all ${lang === language ? 'opacity-100 scale-110' : 'opacity-30 hover:opacity-60'}`}
            title={LANGUAGE_META[lang].label}
          >
            {LANGUAGE_META[lang].flag}
          </Link>
        ))}
      </div>

      {/* Card */}
      <FlashCard
        front={currentWord.english}
        back={currentWord[language]}
        pronunciation={currentWord.pronunciation?.[language]}
        example={currentWord.example?.[language]}
        onCorrect={handleCorrect}
        onSkip={handleSkip}
      />

      <p className="text-center text-xs text-on-surface-variant mt-6 font-body">
        English → {langMeta.label} · Tap card to flip
      </p>
    </div>
  );
}
