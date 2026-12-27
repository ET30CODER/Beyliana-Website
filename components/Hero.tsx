import Link from 'next/link';
import Icon from '@/components/Icon';
import { products } from '@/lib/products';
import { site, whatsappLink } from '@/lib/site';
import { button, buttonWhatsApp, h2, textLink, wrap } from '@/lib/ui';

const steps = [
  { title: 'Tell us what you need', text: 'Send a photo, a link, or just explain it.' },
  { title: 'We find it in China', text: 'We compare factories and get you a good price.' },
  { title: 'You say yes', text: 'You see photos, samples and the price first.' },
  { title: 'We check and deliver', text: 'We check the goods, then send them to Ethiopia.' },
];

export default function Hero() {
  return (
    <>
      <section className="px-5 pb-12 pt-16 text-center sm:px-8 md:pb-16 md:pt-24">
        <p className="text-lg font-medium text-[#424245] md:text-xl">China sourcing agent for Ethiopia</p>
        <h1 className="mx-auto mt-3 max-w-5xl text-[42px] font-semibold leading-[1.05] tracking-tight text-[#1d1d1f] sm:text-6xl lg:text-[80px]">We source it in China. You sell it in Ethiopia.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#424245] md:text-[21px]">We find the factory, get you a good price, check the quality and bring the goods to you.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href="/quote" className={button}>Request a Product</Link>
          <Link href="/sourcing" className={textLink}>See what we do ›</Link>
        </div>
      </section>

      <section className="grid gap-3 px-3 lg:grid-cols-2">
        <Link href="/sourcing/electric-vehicles" className="group flex min-h-[440px] flex-col items-center overflow-hidden rounded-3xl bg-[#f5f5f7] px-6 pt-12 text-center md:min-h-[540px]">
          <h2 className={h2}>Electric cars</h2>
          <p className="mt-2 text-lg text-[#424245]">BYD, Toyota, Volkswagen and more.</p>
          <span className={`${textLink} mt-2 group-hover:underline`}>See cars and prices ›</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/byd-atto3-hero-720.webp" srcSet="/images/byd-atto3-hero-720.webp 720w, /images/byd-atto3-hero.webp 1200w" sizes="(min-width: 1024px) 576px, 90vw" alt="Blue BYD Atto 3 electric car" width={1200} height={675} fetchPriority="low" className="mt-auto w-full max-w-xl mix-blend-multiply" />
        </Link>
        <Link href="/tools" className="group flex min-h-[440px] flex-col items-center overflow-hidden rounded-3xl bg-[#001a4d] px-6 pt-12 text-center text-white md:min-h-[540px]">
          <h2 className="text-3xl font-semibold tracking-tight md:text-[44px] md:leading-[1.1]">Know the full cost first</h2>
          <p className="mt-2 text-lg text-gray-200">Price, transport and tax. In birr.</p>
          <span className="mt-3 text-[17px] font-medium text-[#A9C7FF] group-hover:underline">Open the calculator ›</span>
          <div className="mb-8 mt-10 w-full max-w-sm rounded-3xl bg-white p-7 md:mb-12 md:mt-auto text-left text-[#1d1d1f]">
            <p className="text-[#424245]">Example: goods and transport</p>
            <p className="text-3xl font-semibold tracking-tight">100,000 birr</p>
            <dl className="mt-5 space-y-2.5 border-t border-gray-200 pt-4 text-[17px]">
              <div className="flex justify-between"><dt>Tax on solar panels</dt><dd className="font-semibold">21,450</dd></div>
              <div className="flex justify-between"><dt>Tax on phones</dt><dd className="font-semibold">38,700</dd></div>
              <div className="flex justify-between"><dt>Tax on furniture</dt><dd className="font-semibold">73,780</dd></div>
            </dl>
          </div>
        </Link>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <h2 className={`${h2} text-center`}>What can we find for you?</h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {products.map((item) => (
            <li key={item.slug}>
              <Link href={`/sourcing/${item.slug}`} className="flex h-full flex-col rounded-3xl bg-[#f5f5f7] p-5 hover:bg-[#ececef] md:p-7">
                <Icon name={item.icon} className="h-9 w-9 text-[#1d1d1f]" />
                <span className="mt-6 text-lg font-semibold leading-snug text-[#1d1d1f] md:mt-10">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f5f5f7] py-20 md:py-28">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>How it works</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="text-5xl font-semibold text-[#C93C0A]">{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-[#1d1d1f]">{step.title}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed text-[#424245]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <div className="grid gap-12 md:grid-cols-2">
          <h2 className={h2}>A real office in China. A real office in Addis Ababa.</h2>
          <div className="space-y-7 text-[17px] leading-relaxed text-[#424245]">
            <p><strong className="block text-xl font-semibold text-[#1d1d1f]">Yiwu, China</strong>{site.chinaAddress}</p>
            <p><strong className="block text-xl font-semibold text-[#1d1d1f]">Addis Ababa, Ethiopia</strong>{site.ethiopiaAddress}</p>
            <Link href="/about-us" className={textLink}>About Beyliana ›</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 px-5 py-20 text-center md:py-28">
        <h2 className={h2}>What are you looking for?</h2>
        <p className="mt-4 text-lg text-[#424245] md:text-[21px]">Send us a photo. We will start looking.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={whatsappLink('Hi Beyliana, I am looking for a product from China.')} target="_blank" rel="noopener noreferrer" className={buttonWhatsApp}>Send on WhatsApp</a>
          <Link href="/contact" className={textLink}>WeChat, phone and email ›</Link>
        </div>
      </section>
    </>
  );
}
