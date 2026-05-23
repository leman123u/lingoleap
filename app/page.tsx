import Link from 'next/link';
import type { Language } from '@/lib/types';
import { DECKS } from '@/lib/vocabulary';
import { LANGUAGE_META } from '@/components/LanguageFlag';

const LANGUAGE_CONFIG: Array<{
  lang: Language;
  tagline: string;
}> = [
  { lang: 'azerbaijani', tagline: 'Spoken by 30M+ people in Azerbaijan & Iran' },
  { lang: 'turkish',     tagline: 'Spoken by 85M+ people across Turkey & Central Asia' },
  { lang: 'russian',     tagline: 'Spoken by 150M+ people — the largest Slavic language' },
  { lang: 'english',     tagline: "The world's most widely studied second language" },
];

const totalWords = DECKS.reduce((sum, d) => sum + d.words.length, 0);

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-8">
      {/* Hero */}
      <div className="text-center mb-10 relative overflow-hidden py-6">
        <div className="hero-glow" />
        <h1 className="relative z-10 text-4xl font-bold font-headline text-on-surface mb-2 tracking-tight">
          LingoLeap
        </h1>
        <p className="relative z-10 text-on-surface-variant text-lg font-body">
          Learn a new language — one bite at a time.
        </p>
        <div className="relative z-10 flex items-center justify-center gap-4 mt-4 text-sm text-on-surface-variant/60 font-body">
          <span>{totalWords} words</span>
          <span>·</span>
          <span>{DECKS.length} decks</span>
          <span>·</span>
          <span>AI tutor</span>
        </div>
      </div>

      {/* Language cards */}
      <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 px-1 font-body">
        Choose a language to learn
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {LANGUAGE_CONFIG.map(({ lang, tagline }) => {
          const meta = LANGUAGE_META[lang];
          return (
            <Link
              key={lang}
              href={`/levels?lang=${lang}`}
              className="card-glow bg-surface-container rounded-xl p-5 flex flex-col gap-3 border border-outline-variant/25 hover:scale-[1.01]"
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl">{meta.flag}</span>
                <div>
                  <p className="font-bold font-headline text-on-surface text-lg leading-tight">{meta.label}</p>
                  <p className="text-on-surface-variant text-sm font-body">{meta.native}</p>
                </div>
              </div>
              <p className="text-on-surface-variant text-xs leading-relaxed font-body">{tagline}</p>
              <div className="mt-auto">
                <span className="inline-flex items-center gap-1 text-primary text-xs font-semibold px-3 py-1 rounded-full border border-primary-container/25 bg-primary-container/10 font-body">
                  Start learning
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* How it works */}
      <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 px-1 font-body">
        How it works
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: 'style',      title: 'Flashcards', desc: 'Flip & learn vocabulary', href: '/flashcards' },
          { icon: 'quiz',       title: 'Quiz',        desc: 'Test your knowledge',    href: '/quiz' },
          { icon: 'forum',      title: 'AI Chat',     desc: 'Practice with Claude',   href: '/chat' },
          { icon: 'monitoring', title: 'Progress',    desc: 'Track streak & XP',      href: '/dashboard' },
        ].map(f => (
          <Link
            key={f.href}
            href={f.href}
            className="card-glow bg-surface-container rounded-xl p-4 flex flex-col items-center text-center gap-2 border border-outline-variant/25 transition-all"
          >
            <span className="material-symbols-outlined text-primary-container" style={{ fontSize: '32px' }}>{f.icon}</span>
            <p className="font-semibold font-headline text-on-surface text-sm">{f.title}</p>
            <p className="text-on-surface-variant text-xs font-body">{f.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
