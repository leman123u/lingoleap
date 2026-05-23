import type { Language } from '@/lib/types';

const LANGUAGE_META: Record<Language, { flag: string; label: string; native: string }> = {
  english:    { flag: '🇬🇧', label: 'English',    native: 'English' },
  azerbaijani: { flag: '🇦🇿', label: 'Azerbaijani', native: 'Azərbaycan' },
  turkish:    { flag: '🇹🇷', label: 'Turkish',    native: 'Türkçe' },
  russian:    { flag: '🇷🇺', label: 'Russian',    native: 'Русский' },
};

interface LanguageFlagProps {
  language: Language;
  showNative?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function LanguageFlag({ language, showNative = false, size = 'md' }: LanguageFlagProps) {
  const meta = LANGUAGE_META[language];
  const flagSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-5xl' : 'text-3xl';
  const textSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';

  return (
    <div className="flex flex-col items-center gap-1">
      <span className={flagSize}>{meta.flag}</span>
      <span className={`font-semibold text-duo-gray-900 ${textSize}`}>
        {showNative ? meta.native : meta.label}
      </span>
    </div>
  );
}

export { LANGUAGE_META };
