'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { translated } from '@/lib/i18n/routes';

/* On English pages only: one line that offers Amharic in Ethiopia and Chinese in China.
   It never moves the visitor by itself, so Google can read every language, and it asks only once. */
const offers = {
  am: { lang: 'am', text: 'ይህን ገጽ በአማርኛ ያንብቡ', close: 'ዝጋ' },
  zh: { lang: 'zh-CN', text: '用中文阅读本页', close: '关闭' },
} as const;
const byCountry: Record<string, keyof typeof offers> = { ET: 'am', CN: 'zh' };
const key = 'beyliana-language-chosen';

export function rememberChoice() {
  try { localStorage.setItem(key, '1'); } catch { /* Private browsing: the line may come back next time. */ }
}
const hasChosen = () => { try { return localStorage.getItem(key) !== null; } catch { return false; } };

export default function LanguageHint() {
  const pathname = usePathname();
  const [offer, setOffer] = useState<keyof typeof offers | null>(null);

  useEffect(() => {
    if (hasChosen()) return;
    const stop = new AbortController();
    // Wait until the page itself is ready.
    const wait = setTimeout(async () => {
      try {
        const browser = navigator.language.slice(0, 2);
        const country = browser === 'am' ? 'ET' : browser === 'zh' ? 'CN' : (await (await fetch('/api/country', { signal: stop.signal })).json()).country;
        if (!hasChosen()) setOffer(byCountry[country] ?? null);
      } catch { /* No answer: the visitor simply sees no line. */ }
    }, 1500);
    return () => { clearTimeout(wait); stop.abort(); };
  }, []);

  const href = offer && translated(pathname, offer);
  if (!offer || !href) return null;
  const done = () => { rememberChoice(); setOffer(null); };
  const { lang, text, close } = offers[offer];
  return (
    <div lang={lang} role="status" className="fixed left-1/2 top-[69px] z-40 flex w-max max-w-[calc(100vw-24px)] -translate-x-1/2 items-center rounded-full border border-gray-200 bg-white pl-5 pr-1 shadow-lg">
      <Link href={href} hrefLang={lang} onClick={done} className="py-2.5 text-base font-medium text-[#0B4AB3] hover:underline">{text} ›</Link>
      <button type="button" onClick={done} aria-label={close} className="ml-1 flex h-11 w-11 items-center justify-center rounded-full text-[#5f5f64] hover:bg-gray-100">
        <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  );
}
