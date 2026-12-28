import type { ReactNode } from 'react';
import ContactFloat from '@/components/ContactFloat';
import Footer from '@/components/Footer';
import LanguageHint from '@/components/LanguageHint';
import Navbar from '@/components/Navbar';
import { htmlLang, type Lang } from '@/lib/i18n/routes';

/* Menu, page and footer in one language. */
export default function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <div lang={htmlLang[lang]} className="flex min-h-full flex-grow flex-col">
      <Navbar lang={lang} />
      {lang === 'en' && <LanguageHint />}
      <main className="flex-grow">{children}</main>
      <Footer lang={lang} />
      <ContactFloat lang={lang} />
    </div>
  );
}
