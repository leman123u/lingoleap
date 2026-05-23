import Link from 'next/link';

const LEVELS = [
  {
    id: 'beginner',
    label: 'Beginner',
    icon: 'eco',
    desc: 'Basic words, greetings, numbers',
    iconColor: '#4ade80',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    icon: 'local_fire_department',
    desc: 'Sentences, phrases, grammar',
    iconColor: '#FF5C00',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: 'bolt',
    desc: 'Idioms, complex vocabulary',
    iconColor: '#c084fc',
  },
];

export default async function LevelsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang = 'azerbaijani' } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-5 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface font-semibold text-sm mb-6 transition-colors font-body"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
        Back
      </Link>

      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold font-headline text-on-surface mb-2">Choose Your Level</h1>
        <p className="text-on-surface-variant text-lg font-body">How much do you already know?</p>
      </div>

      <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3 px-1 font-body">
        Select a difficulty
      </h2>

      <div className="flex flex-col gap-4">
        {LEVELS.map(({ id, label, icon, desc, iconColor }) => (
          <Link
            key={id}
            href={`/flashcards?lang=${lang}&level=${id}`}
            className="card-glow bg-surface-container rounded-xl p-5 flex items-center gap-4 border border-outline-variant/25 hover:scale-[1.01]"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '44px', color: iconColor }}
            >
              {icon}
            </span>
            <div className="flex-1">
              <p className="font-bold font-headline text-on-surface text-xl leading-tight">{label}</p>
              <p className="text-on-surface-variant text-sm font-body mt-1">{desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-on-surface-variant text-xs font-semibold px-3 py-1.5 rounded-full bg-surface-container-high font-body whitespace-nowrap">
              Start
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
