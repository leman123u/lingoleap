'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Language, UserProgress } from '@/lib/types';
import { getOrCreateProgress } from '@/lib/storage';
import { xpProgressInLevel } from '@/lib/xp';
import { DECKS } from '@/lib/vocabulary';
import { LANGUAGE_META } from '@/components/LanguageFlag';
import { ProgressBar } from '@/components/ProgressBar';

const LANGUAGES: Language[] = ['azerbaijani', 'turkish', 'russian', 'english'];

export function DashboardClient() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getOrCreateProgress());
  }, []);

  if (!progress) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-container border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalXP = LANGUAGES.reduce((sum, lang) => sum + progress.languages[lang].totalXP, 0);
  const maxStreak = Math.max(...LANGUAGES.map(l => progress.languages[l].streakDays));
  const totalCards = LANGUAGES.reduce(
    (sum, lang) => sum + progress.languages[lang].deckProgress.reduce((s, d) => s + d.completedCardIds.length, 0),
    0
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold font-headline text-on-surface mb-6">Your Progress</h1>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: 'local_fire_department', label: 'Streak',   value: maxStreak,  color: 'text-[#FF5C00]' },
          { icon: 'star',                  label: 'Total XP', value: totalXP,    color: 'text-primary' },
          { icon: 'style',                 label: 'Cards',    value: totalCards, color: 'text-green-400' },
        ].map(stat => (
          <div key={stat.label} className="bg-surface-container rounded-xl p-4 text-center border border-outline-variant/20">
            <span className={`material-symbols-outlined ${stat.color}`} style={{ fontSize: '28px' }}>{stat.icon}</span>
            <div className={`text-2xl font-bold font-headline mt-1 ${stat.color}`}>{stat.value}</div>
            <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wide mt-0.5 font-body">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Per-language stats */}
      <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 font-body">
        Language Progress
      </h2>
      <div className="flex flex-col gap-4 mb-8">
        {LANGUAGES.map(lang => {
          const stats = progress.languages[lang];
          const meta = LANGUAGE_META[lang];
          const xpInfo = xpProgressInLevel(stats.totalXP);
          const cardsCompleted = stats.deckProgress.reduce((s, d) => s + d.completedCardIds.length, 0);
          const totalAvail = DECKS.reduce((s, d) => s + d.words.length, 0);
          const lastScore = stats.quizScores.slice(-1)[0];

          return (
            <div key={lang} className="bg-surface-container rounded-xl p-5 border border-outline-variant/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{meta.flag}</span>
                  <div>
                    <p className="font-bold font-headline text-on-surface">{meta.label}</p>
                    <p className="text-xs text-on-surface-variant font-body">
                      Level {stats.level} · {stats.streakDays} day streak
                    </p>
                  </div>
                </div>
                <span className="text-primary font-bold font-headline text-sm">{stats.totalXP} XP</span>
              </div>

              {/* XP bar */}
              <div className="mb-2">
                <div className="flex justify-between text-xs text-on-surface-variant mb-1 font-body">
                  <span>Level {stats.level}</span>
                  <span>{xpInfo.current} / {xpInfo.needed} XP</span>
                  <span>Level {stats.level + 1}</span>
                </div>
                <ProgressBar value={xpInfo.current} max={xpInfo.needed} colorClass="bg-primary" height="h-2" />
              </div>

              {/* Cards bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-on-surface-variant mb-1 font-body">
                  <span>Cards learned</span>
                  <span>{cardsCompleted} / {totalAvail}</span>
                </div>
                <ProgressBar value={cardsCompleted} max={totalAvail} colorClass="bg-green-400" height="h-2" />
              </div>

              {lastScore && (
                <p className="text-xs text-on-surface-variant mb-3 font-body">
                  Last quiz:{' '}
                  <span className={`font-bold ${lastScore.score >= 80 ? 'text-green-400' : lastScore.score >= 60 ? 'text-primary' : 'text-error'}`}>
                    {lastScore.score}%
                  </span>
                  {' '}on {new Date(lastScore.dateTaken).toLocaleDateString()}
                </p>
              )}

              <div className="flex gap-2">
                <Link
                  href={`/flashcards?lang=${lang}`}
                  className="flex-1 py-2 text-center text-xs font-semibold rounded-lg bg-primary-container/10 text-primary hover:bg-primary-container/20 transition-colors font-body border border-primary-container/20"
                >
                  Flashcards
                </Link>
                <Link
                  href={`/quiz?lang=${lang}`}
                  className="flex-1 py-2 text-center text-xs font-semibold rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors font-body"
                >
                  Quiz
                </Link>
                <Link
                  href={`/chat?lang=${lang}`}
                  className="flex-1 py-2 text-center text-xs font-semibold rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors font-body"
                >
                  Chat
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiz history */}
      {LANGUAGES.some(l => progress.languages[l].quizScores.length > 0) && (
        <>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 font-body">
            Recent Quiz Scores
          </h2>
          <div className="bg-surface-container rounded-xl border border-outline-variant/20 overflow-hidden mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline-variant/20 text-xs text-on-surface-variant font-semibold uppercase tracking-wide font-body">
                  <th className="text-left px-4 py-3">Language</th>
                  <th className="text-left px-4 py-3">Deck</th>
                  <th className="text-right px-4 py-3">Score</th>
                  <th className="text-right px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {LANGUAGES.flatMap(lang =>
                  progress.languages[lang].quizScores.slice(-3).reverse().map((qs, i) => {
                    const deck = DECKS.find(d => d.id === qs.deckId);
                    return (
                      <tr key={`${lang}-${i}`} className="border-b border-outline-variant/10 last:border-0">
                        <td className="px-4 py-3 font-body text-on-surface">
                          <span className="mr-1">{LANGUAGE_META[lang].flag}</span>
                          {LANGUAGE_META[lang].label}
                        </td>
                        <td className="px-4 py-3 text-on-surface-variant font-body">{deck?.name ?? qs.deckId}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`font-bold font-headline ${qs.score >= 80 ? 'text-green-400' : qs.score >= 60 ? 'text-primary' : 'text-error'}`}>
                            {qs.score}%
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-on-surface-variant text-xs font-body">
                          {new Date(qs.dateTaken).toLocaleDateString()}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {totalXP === 0 && (
        <div className="text-center py-8">
          <p className="text-on-surface-variant mb-4 font-body">No activity yet! Start learning to see your progress.</p>
          <Link
            href="/"
            className="inline-block bg-primary-container text-white font-semibold px-6 py-3 rounded-xl btn-primary font-body"
          >
            Start learning →
          </Link>
        </div>
      )}
    </div>
  );
}
