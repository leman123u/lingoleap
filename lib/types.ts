export type Language = 'english' | 'azerbaijani' | 'turkish' | 'russian';
export type VocabCategory = 'greetings' | 'numbers' | 'colors' | 'food' | 'travel' | 'family' | 'common_phrases';
export type WordLevel = 'beginner' | 'intermediate' | 'advanced';

export interface VocabWord {
  id: string;
  category: VocabCategory;
  level: WordLevel;
  english: string;
  azerbaijani: string;
  turkish: string;
  russian: string;
  pronunciation?: { english?: string; azerbaijani?: string; turkish?: string; russian?: string };
  example?: { english?: string; azerbaijani?: string; turkish?: string; russian?: string };
}

export interface Deck {
  id: string;
  name: string;
  category: VocabCategory;
  words: VocabWord[];
}

export interface QuizQuestion {
  wordId: string;
  prompt: string;
  correctAnswer: string;
  options: string[];
  fromLanguage: Language;
  toLanguage: Language;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface DeckProgress {
  deckId: string;
  completedCardIds: string[];
  lastStudied: number;
}

export interface QuizScore {
  deckId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  dateTaken: number;
}

export interface LanguageStats {
  language: Language;
  totalXP: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  deckProgress: DeckProgress[];
  quizScores: QuizScore[];
}

export interface UserProgress {
  version: number;
  activeLanguage: Language;
  languages: Record<Language, LanguageStats>;
}
