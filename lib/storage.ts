import type { DeckProgress, Language, LanguageStats, QuizScore, UserProgress } from './types';
import { xpToLevel } from './xp';

const STORAGE_KEY = 'lingoleap_progress';
const SCHEMA_VERSION = 1;

function makeLanguageStats(language: Language): LanguageStats {
  return { language, totalXP: 0, level: 0, streakDays: 0, lastActiveDate: '', deckProgress: [], quizScores: [] };
}

export function createDefaultProgress(): UserProgress {
  return {
    version: SCHEMA_VERSION,
    activeLanguage: 'azerbaijani',
    languages: {
      english:    makeLanguageStats('english'),
      azerbaijani: makeLanguageStats('azerbaijani'),
      turkish:    makeLanguageStats('turkish'),
      russian:    makeLanguageStats('russian'),
    },
  };
}

export function loadProgress(): UserProgress | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProgress;
  } catch {
    return null;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getOrCreateProgress(): UserProgress {
  return loadProgress() ?? createDefaultProgress();
}

export function getLanguageStats(lang: Language): LanguageStats {
  const p = getOrCreateProgress();
  return p.languages[lang] ?? makeLanguageStats(lang);
}

export function setActiveLanguage(lang: Language): void {
  const p = getOrCreateProgress();
  p.activeLanguage = lang;
  saveProgress(p);
}

export function awardXP(lang: Language, amount: number): number {
  const p = getOrCreateProgress();
  const stats = p.languages[lang];
  const today = new Date().toISOString().slice(0, 10);

  if (stats.lastActiveDate === '') {
    stats.streakDays = 1;
    stats.lastActiveDate = today;
  } else if (stats.lastActiveDate === today) {
    // same day — no streak change
  } else {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (stats.lastActiveDate === yesterday) {
      stats.streakDays += 1;
    } else {
      stats.streakDays = 1;
    }
    stats.lastActiveDate = today;
  }

  stats.totalXP += amount;
  stats.level = xpToLevel(stats.totalXP);
  saveProgress(p);
  return stats.totalXP;
}

export function markCardCompleted(lang: Language, deckId: string, wordId: string): void {
  const p = getOrCreateProgress();
  const stats = p.languages[lang];
  let deck = stats.deckProgress.find((d: DeckProgress) => d.deckId === deckId);
  if (!deck) {
    deck = { deckId, completedCardIds: [], lastStudied: Date.now() };
    stats.deckProgress.push(deck);
  }
  if (!deck.completedCardIds.includes(wordId)) {
    deck.completedCardIds.push(wordId);
  }
  deck.lastStudied = Date.now();
  saveProgress(p);
}

export function recordQuizScore(lang: Language, score: QuizScore): void {
  const p = getOrCreateProgress();
  p.languages[lang].quizScores.push(score);
  saveProgress(p);
}
