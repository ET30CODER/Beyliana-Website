'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { site, whatsappLink } from '@/lib/site';

const links = [
  { name: 'Products', href: '/sourcing' },
  { name: 'Services', href: '/services' },
  { name: 'Tools', href: '/tools' },
  { name: 'Guides', href: '/blog' },
  { name: 'FAQ', href: '/faq' },
  { name: 'About', href: '/about-us' },
  { name: 'Contact', href: '/contact' },
];

const languages = [
  { short: 'EN', name: 'English', href: '/', lang: 'en' },
  { short: 'አማ', name: 'አማርኛ', href: '/am', lang: 'am' },
  { short: '中文', name: '中文', href: '/zh', lang: 'zh-CN' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setIsOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const language = isActive('/am') ? 'am' : isActive('/zh') ? 'zh-CN' : 'en';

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" onClick={close} className="flex-shrink-0">
          <Image src="/images/beyliana-import-sourcing-logo.svg" alt="Beyliana home" width={180} height={40} priority className="h-auto w-[132px] lg:w-[156px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined} className={`border-b-2 py-2 text-[15px] font-semibold ${isActive(link.href) ? 'border-[#C93C0A] text-[#C93C0A]' : 'border-transparent text-[#002060] hover:text-[#C93C0A]'}`}>{link.name}</Link>
          ))}
        </nav>

        <div className="hidden flex-shrink-0 items-center gap-5 lg:flex">
          <nav aria-label="Language" className="flex items-center text-sm">
            {languages.map((item) => (
              <Link key={item.lang} href={item.href} lang={item.lang} hrefLang={item.lang} aria-label={item.name} aria-current={language === item.lang ? 'true' : undefined} className={`px-2 py-2 first:pl-0 ${language === item.lang ? 'font-bold text-[#002060]' : 'text-gray-600 hover:text-[#C93C0A]'}`}>{item.short}</Link>
            ))}
          </nav>
          <Link href="/quote" className="whitespace-nowrap rounded-lg bg-[#C93C0A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A83208]">Request a Product</Link>
        </div>

        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? 'Close menu' : 'Open menu'} className="-mr-2 flex h-12 w-12 items-center justify-center rounded-md text-[#002060] lg:hidden">
          <svg aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white px-5 pb-8 pt-2 lg:hidden">
          <nav aria-label="Main">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={close} aria-current={isActive(link.href) ? 'page' : undefined} className={`block border-b border-gray-200 py-3.5 text-lg font-semibold ${isActive(link.href) ? 'text-[#C93C0A]' : 'text-[#002060]'}`}>{link.name}</Link>
            ))}
          </nav>
          <nav aria-label="Language" className="mt-5 grid grid-cols-3 rounded-lg border border-gray-300 text-center">
            {languages.map((item) => (
              <Link key={item.lang} href={item.href} lang={item.lang} hrefLang={item.lang} onClick={close} aria-current={language === item.lang ? 'true' : undefined} className={`border-l border-gray-300 py-3 first:border-l-0 ${language === item.lang ? 'font-bold text-[#002060] bg-gray-100' : 'text-gray-700'}`}>{item.name}</Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 pt-6">
            <Link href="/quote" onClick={close} className="block rounded-lg bg-[#C93C0A] py-3.5 text-center font-bold text-white">Request a Product</Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#25D366] py-3.5 text-center font-bold text-[#052e16]">WhatsApp</a>
              <a href={`tel:+${site.whatsappNumber}`} className="rounded-lg border border-[#002060] py-3.5 text-center font-bold text-[#002060]">Call</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
