import Link from 'next/link';
import CallBack from '@/components/CallBack';
import { t } from '@/lib/i18n';
import { to, type Lang } from '@/lib/i18n/routes';

/* A first step for people who want to import but do not know how to begin. `short` leaves out the three steps. */
const steps = [
  { title: 'See what sells', text: 'The ten products Ethiopia buys most from China, with the tax on each.', href: '/blog/what-ethiopia-imports-from-china' },
  { title: 'Learn the steps', text: 'The licence, the bank, the money and your first order.', href: '/blog/import-business-ethiopia' },
  { title: 'Know the cost', text: 'Choose your products and see the full cost in birr.', href: '/tools' },
];

export default function StartHere({ lang, short = false }: { lang: Lang; short?: boolean }) {
  return (
    <div id="start" className="scroll-mt-24 rounded-3xl bg-[#f5f5f7] p-6 sm:p-10 md:p-14">
      {!short && (
        <>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-[44px] md:leading-[1.1]">{t('New to importing? Start here.', lang)}</h2>
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.href}>
                <Link href={to(step.href, lang)} className="flex h-full flex-col rounded-2xl bg-white p-6 hover:shadow-md">
                  <span className="text-3xl font-semibold text-[#C93C0A]">{i + 1}</span>
                  <span className="mt-2 text-xl font-semibold text-[#1d1d1f]">{t(step.title, lang)} <span aria-hidden="true" className="text-[#0B4AB3]">›</span></span>
                  <span className="mt-1.5 text-[17px] leading-relaxed text-[#424245]">{t(step.text, lang)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </>
      )}
      <div className={`grid gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-14 ${short ? '' : 'mt-12 border-t border-gray-300 pt-10'}`}>
        <div>
          {short ? <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">{t('New to importing? Ask us.', lang)}</h2> : <h3 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] md:text-3xl">{t('Not sure? Write to us.', lang)}</h3>}
          <p className="mt-3 text-lg leading-relaxed text-[#424245]">{t('We are here to answer your questions. You do not need to know the product or the steps yet.', lang)}</p>
        </div>
        <CallBack lang={lang} />
      </div>
    </div>
  );
}
