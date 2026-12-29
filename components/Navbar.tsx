'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { rememberChoice } from '@/components/LanguageHint';
import { to, toEnglish, translated, type Lang } from '@/lib/i18n/routes';
import { ui } from '@/lib/i18n/ui';
import { phones, whatsappLink } from '@/lib/site';

const menu = [
  { name: 'What We Do', href: '/sourcing' },
  { name: 'Cost Calculator', href: '/tools' },
  { name: 'Guides', href: '/blog' },
  { name: 'FAQ', href: '/faq' },
  { name: 'About', href: '/about-us' },
  { name: 'Contact', href: '/contact' },
];

const languages = [
  { short: 'EN', name: 'English', code: 'en', lang: 'en' },
  { short: 'አማ', name: 'አማርኛ', code: 'am', lang: 'am' },
  { short: '中文', name: '中文', code: 'zh', lang: 'zh-CN' },
] as const;

export default function Navbar({ lang }: { lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setIsOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const links = menu.filter((link) => translated(link.href, lang)).map((link) => ({ name: ui(link.name, lang), href: to(link.href, lang) }));
  // The language switch opens the same page in the other language. Without one, it opens the home page.
  const english = toEnglish(pathname);
  const inLanguage = (code: Lang) => translated(english, code) ?? to('/', code);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsOpen(false); };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => { if (wide.matches) setIsOpen(false); };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link href={to('/', lang)} onClick={close} className="flex-shrink-0">
          <Image src="/images/beyliana-import-sourcing-logo.svg" alt={ui('Beyliana home', lang)} width={180} height={40} priority className="h-auto w-[132px] lg:w-[140px]" />
        </Link>

        <nav aria-label={ui('Main', lang)} className="hidden items-center gap-5 lg:flex xl:gap-8">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined} className={`whitespace-nowrap py-2 text-[15px] hover:text-[#1d1d1f] ${isActive(link.href) ? 'font-semibold text-[#1d1d1f]' : 'text-[#424245]'}`}>{link.name}</Link>
          ))}
        </nav>

        <div className="hidden flex-shrink-0 items-center gap-5 lg:flex">
          <nav aria-label={ui('Language', lang)} className="flex items-center text-sm">
            {languages.map((item) => (
              <Link key={item.lang} href={inLanguage(item.code)} lang={item.lang} hrefLang={item.lang} onClick={rememberChoice} aria-label={item.name} aria-current={lang === item.code ? 'true' : undefined} className={`px-2 py-2 first:pl-0 ${lang === item.code ? 'font-bold text-[#1d1d1f]' : 'text-gray-600 hover:text-[#C93C0A]'}`}>{item.short}</Link>
            ))}
          </nav>
          <Link href={to('/quote', lang)} className="whitespace-nowrap rounded-full bg-[#C93C0A] px-4 py-2 text-[15px] font-medium text-white hover:bg-[#A83208]">{ui('Request a Product', lang)}</Link>
        </div>

        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={ui(isOpen ? 'Close menu' : 'Open menu', lang)} className="-mr-2 flex h-12 w-12 items-center justify-center rounded-md text-[#1d1d1f] lg:hidden">
          <svg aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-2 lg:hidden">
          <nav aria-label={ui('Main', lang)}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} aria-current={isActive(link.href) ? 'page' : undefined} className={`block border-b border-gray-200 py-3.5 text-2xl font-semibold tracking-tight ${isActive(link.href) ? 'text-[#C93C0A]' : 'text-[#1d1d1f]'}`}>{link.name}</Link>
            ))}
          </nav>
          <nav aria-label={ui('Language', lang)} className="mt-5 grid grid-cols-3 rounded-lg border border-gray-300 text-center">
            {languages.map((item) => (
              <Link key={item.lang} href={inLanguage(item.code)} lang={item.lang} hrefLang={item.lang} onClick={() => { rememberChoice(); close(); }} aria-current={lang === item.code ? 'true' : undefined} className={`border-l border-gray-300 py-3 first:border-l-0 ${lang === item.code ? 'font-bold text-[#1d1d1f] bg-gray-100' : 'text-gray-700'}`}>{item.name}</Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 pt-6">
            <Link href={to('/quote', lang)} onClick={close} className="block rounded-full bg-[#C93C0A] py-3.5 text-center text-[17px] font-medium text-white">{ui('Request a Product', lang)}</Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] py-3.5 text-center text-[17px] font-medium text-[#052e16]">{ui('WhatsApp', lang)}</a>
              <a href={`tel:+${phones(lang)[0].number}`} className="rounded-full border border-[#1d1d1f] py-3.5 text-center text-[17px] font-medium text-[#1d1d1f]">{ui('Call', lang)}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
