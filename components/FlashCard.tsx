'use client';

import { useState } from 'react';

interface FlashCardProps {
  front: string;
  back: string;
  pronunciation?: string;
  example?: string;
  onCorrect: () => void;
  onSkip: () => void;
}

export function FlashCard({ front, back, pronunciation, example, onCorrect, onSkip }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  function handleCorrect(e: React.MouseEvent) {
    e.stopPropagation();
    onCorrect();
    setIsFlipped(false);
  }

  function handleSkip(e: React.MouseEvent) {
    e.stopPropagation();
    onSkip();
    setIsFlipped(false);
  }

  return (
    <div
      className="w-full max-w-sm mx-auto cursor-pointer select-none"
      style={{ perspective: '1000px', height: '280px' }}
      onClick={() => setIsFlipped(f => !f)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-surface-container border border-outline-variant/25 p-6"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-4 font-body">
            Tap to reveal
          </p>
          <p className="text-4xl font-bold font-headline text-on-surface text-center">{front}</p>
          {pronunciation && (
            <p className="mt-3 text-sm text-on-surface-variant italic font-body">/{pronunciation}/</p>
          )}
          <div className="mt-6 flex items-center gap-1.5 text-on-surface-variant text-xs font-body">
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>flip</span>
            <span>flip card</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-surface-container-high border border-primary-container/30 p-6"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-4xl font-bold font-headline text-primary text-center mb-2">{back}</p>
          {example && (
            <p className="text-xs text-center text-on-surface-variant italic mt-1 mb-4 font-body">
              &ldquo;{example}&rdquo;
            </p>
          )}
          <div className="mt-auto flex gap-3 w-full">
            <button
              onClick={handleSkip}
              className="flex-1 py-2.5 rounded-lg bg-error-container text-error font-semibold text-sm font-body transition-all hover:brightness-110 active:translate-y-px"
            >
              Again
            </button>
            <button
              onClick={handleCorrect}
              className="flex-1 py-2.5 rounded-lg bg-primary-container text-white font-semibold text-sm font-body btn-primary"
            >
              Got it! +10 XP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
