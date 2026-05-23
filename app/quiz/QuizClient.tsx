'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Deck, Language, QuizQuestion } from '@/lib/types';
import { awardXP, recordQuizScore } from '@/lib/storage';
import { XP_REWARDS } from '@/lib/xp';
import { QuizOption } from '@/components/QuizOption';
import { ProgressBar } from '@/components/ProgressBar';
import { LANGUAGE_META } from '@/components/LanguageFlag';

type OptionState = 'neutral' | 'selected' | 'correct' | 'wrong';

interface QuizClientProps {
  questions: QuizQuestion[];
  language: Language;
  deckId: string;
  deckName: string;
  allDecks: Deck[];
}

export function QuizClient({ questions, language, deckId, deckName, allDecks }: QuizClientProps) {
  const router = useRouter();
  const [qIndex, setQIndex] = useState(0);
  const [optionStates, setOptionStates] = useState<Record<string, OptionState>>({});
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [done, setDone] = useState(false);
  const savedRef = useRef(false);

  const langMeta = LANGUAGE_META[language];
  const q = questions[qIndex];

  useEffect(() => {
    setOptionStates({});
    setAnswered(false);
  }, [qIndex]);

  useEffect(() => {
    if (done && !savedRef.current) {
      savedRef.current = true;
      const score = Math.round((correctCount / questions.length) * 100);
      recordQuizScore(language, {
        deckId,
        score,
        totalQuestions: questions.length,
        correctAnswers: correctCount,
        dateTaken: Date.now(),
      });
      awardXP(language, XP_REWARDS.quizCompleteBonus);
    }
  }, [done, correctCount, questions.length, language, deckId]);

  function handleAnswer(option: string) {
    if (answered) return;
    const isCorrect = option === q.correctAnswer;
    const newStates: Record<string, OptionState> = {};

    q.options.forEach(opt => {
      if (opt === option) newStates[opt] = isCorrect ? 'correct' : 'wrong';
      else if (opt === q.correctAnswer) newStates[opt] = 'correct';
      else newStates[opt] = 'neutral';
    });

    setOptionStates(newStates);
    setAnswered(true);

    if (isCorrect) {
      awardXP(language, XP_REWARDS.quizCorrect);
      setSessionXP(s => s + XP_REWARDS.quizCorrect);
      setCorrectCount(c => c + 1);
    }

    setTimeout(() => {
      if (qIndex + 1 >= questions.length) setDone(true);
      else setQIndex(i => i + 1);
    }, 1200);
  }

  if (done) {
    const score = Math.round((correctCount / questions.length) * 100);
    const resultIcon = score >= 80 ? 'emoji_events' : score >= 60 ? 'thumb_up' : 'menu_book';
    const scoreColor = score >= 80 ? 'text-green-400' : score >= 60 ? 'text-primary' : 'text-error';
    const barColor = score >= 80 ? 'bg-green-400' : score >= 60 ? 'bg-primary-container' : 'bg-error-container';

    return (
      <div className="max-w-sm mx-auto px-4 py-12 text-center">
        <span className="material-symbols-outlined text-primary-container mb-4" style={{ fontSize: '64px' }}>
          {resultIcon}
        </span>
        <h2 className="text-2xl font-bold font-headline text-on-surface mb-1">Quiz Complete!</h2>
        <p className="text-on-surface-variant mb-6 font-body">{deckName} · {langMeta.flag} {langMeta.label}</p>

        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 mb-6">
          <div className={`text-5xl font-bold font-headline mb-1 ${scoreColor}`}>{score}%</div>
          <p className="text-on-surface-variant text-sm mb-4 font-body">{correctCount} of {questions.length} correct</p>
          <ProgressBar value={correctCount} max={questions.length} colorClass={barColor} />
          <p className="text-primary font-semibold mt-4 font-body">
            +{sessionXP + XP_REWARDS.quizCompleteBonus} XP earned
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href={`/quiz?lang=${language}&deck=${deckId}`}
            className="w-full py-3 rounded-xl bg-primary-container text-white font-semibold font-body text-center btn-primary"
          >
            Try again
          </Link>
          <Link
            href={`/flashcards?lang=${language}&deck=${deckId}`}
            className="w-full py-3 rounded-xl bg-surface-container-high text-on-surface font-semibold font-body text-center border border-outline-variant/25 hover:border-primary-container/40 transition-colors"
          >
            Review flashcards
          </Link>
          <Link href="/dashboard" className="text-on-surface-variant text-sm font-semibold font-body hover:text-on-surface transition-colors">
            See my progress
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
              {langMeta.flag} {deckName}
            </span>
            <span className="text-xs text-on-surface-variant font-semibold font-body">
              {qIndex + 1} / {questions.length}
            </span>
          </div>
          <ProgressBar value={qIndex} max={questions.length} />
        </div>
        <div className="text-xs font-semibold text-primary bg-primary-container/10 border border-primary-container/20 px-2 py-1 rounded-full font-body">
          +{sessionXP} XP
        </div>
      </div>

      {/* Deck switcher */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {allDecks.map(d => (
          <Link
            key={d.id}
            href={`/quiz?lang=${language}&deck=${d.id}`}
            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors font-body ${
              d.id === deckId
                ? 'bg-primary-container text-white'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {d.name}
          </Link>
        ))}
      </div>

      {/* Question */}
      <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 font-body">
          Translate to {langMeta.label}
        </p>
        <p className="text-3xl font-bold font-headline text-on-surface">{q.prompt}</p>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {q.options.map(opt => (
          <QuizOption
            key={opt}
            text={opt}
            state={optionStates[opt] ?? 'neutral'}
            onClick={() => handleAnswer(opt)}
            disabled={answered}
          />
        ))}
      </div>
    </div>
  );
}
