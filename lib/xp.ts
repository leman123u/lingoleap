export const XP_REWARDS = {
  flashcardCorrect: 10,
  quizCorrect: 20,
  quizCompleteBonus: 50,
  chatMessage: 5,
} as const;

export function xpToLevel(totalXP: number): number {
  return Math.floor(Math.sqrt(totalXP / 50));
}

export function xpForNextLevel(currentLevel: number): number {
  return (currentLevel + 1) * (currentLevel + 1) * 50;
}

export function xpProgressInLevel(totalXP: number): { current: number; needed: number; percent: number } {
  const level = xpToLevel(totalXP);
  const levelStart = level * level * 50;
  const levelEnd = xpForNextLevel(level);
  const current = totalXP - levelStart;
  const needed = levelEnd - levelStart;
  return { current, needed, percent: Math.round((current / needed) * 100) };
}
