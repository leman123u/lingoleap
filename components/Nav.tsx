'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/',           label: 'Home',     icon: 'home' },
  { href: '/flashcards', label: 'Cards',    icon: 'style' },
  { href: '/quiz',       label: 'Quiz',     icon: 'quiz' },
  { href: '/chat',       label: 'Chat',     icon: 'forum' },
  { href: '/dashboard',  label: 'Progress', icon: 'monitoring' },
];

export function Nav() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* Mobile bottom bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-low border-t border-outline-variant/20 z-50">
        <div className="flex">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors ${
                isActive(item.href) ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>{item.icon}</span>
              <span className={`text-[10px] font-semibold font-body ${isActive(item.href) ? 'text-primary' : ''}`}>
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Desktop sidebar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant/15 flex-col py-6 px-3 z-50">
        <div className="px-3 mb-8">
          <h1 className="text-xl font-bold font-headline text-primary-container tracking-tight">LingoLeap</h1>
          <p className="text-xs text-on-surface-variant mt-0.5 font-body">Learn languages fast</p>
        </div>

        <div className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-sm font-body transition-all ${
                isActive(item.href)
                  ? 'bg-primary-container/10 text-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{item.icon}</span>
              <span>{item.label}</span>
              {isActive(item.href) && (
                <span className="ml-auto w-1 h-5 bg-primary-container rounded-full" />
              )}
            </Link>
          ))}
        </div>

        <div className="px-3 mt-4 pt-4 border-t border-outline-variant/15">
          <p className="text-xs text-on-surface-variant font-body">LingoLeap &copy; 2026</p>
        </div>
      </nav>
    </>
  );
}
