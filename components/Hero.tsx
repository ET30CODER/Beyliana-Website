import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icon';
import { China, Ethiopia } from '@/components/Skyline';
import { products } from '@/lib/products';
import { site, whatsappLink } from '@/lib/site';
import { button, buttonWhatsApp, h2, textLink, wrap } from '@/lib/ui';

const steps = [
  { title: 'Tell us what you need', text: 'Send a photo, a link, or just explain it.' },
  { title: 'We find it in China', text: 'We compare factories and get you a good price.' },
  { title: 'You say yes', text: 'You see photos, samples and the price first.' },
  { title: 'We check and deliver', text: 'We check the goods, then send them to Ethiopia.' },
];

/* The goods that travel over the sun, from China to Ethiopia. */
const wheel: IconName[] = ['car', 'furniture', 'phone', 'tiles', 'shirt', 'sun', 'machine', 'fridge', 'bag', 'car', 'parts', 'furniture', 'phone', 'box', 'shirt', 'tiles'];

const tints: Record<string, string> = {
  car: 'bg-[#E2ECFF] text-[#0B3B8C]', tiles: 'bg-[#FFE6D8] text-[#96300A]', furniture: 'bg-[#E1F2E7] text-[#14613A]', machine: 'bg-[#FFEFC2] text-[#6E4A00]',
  phone: 'bg-[#EAE5FC] text-[#46319C]', shirt: 'bg-[#FDE2EA] text-[#94193F]', factory: 'bg-[#DDF0F5] text-[#0F5566]', bag: 'bg-[#F4E6D3] text-[#6A4014]',
};

export default function Hero() {
  return (
    <>
      <section className="mb-3 overflow-hidden bg-gradient-to-b from-white via-white to-[#FFD9C0] text-center">
        <div className="relative z-10 px-5 pt-16 sm:px-8 md:pt-20">
        <p className="text-lg font-medium text-[#424245] md:text-xl">China sourcing agent for Ethiopia</p>
        <h1 className="mx-auto mt-3 max-w-5xl text-[42px] font-semibold leading-[1.05] tracking-tight text-[#1d1d1f] sm:text-6xl lg:text-[80px]">We source it in China. You sell it in Ethiopia.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#424245] md:text-[21px]">We find the factory, get you a good price, check the quality and bring the goods to you.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href="/quote" className={button}>Request a Product</Link>
          <Link href="/sourcing" className={textLink}>See what we do ›</Link>
        </div>
        </div>
        <div aria-hidden="true" className="scene relative mt-8">
          <div className="scene-sun" />
          <div className="scene-wheel">
            {wheel.map((name, index) => (
              <span key={index} className="scene-item" style={{ rotate: `${index * 22.5}deg` }}><span className="scene-disc"><Icon name={name} className="h-1/2 w-1/2" /></span></span>
            ))}
          </div>
          <China className="absolute bottom-3 left-0 w-[47%] max-w-[600px]" />
          <Ethiopia className="absolute bottom-3 right-0 w-[47%] max-w-[600px]" />
          <div className="absolute inset-x-0 bottom-0 h-3.5 bg-[#001a4d]" />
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
              <Link href={`/sourcing/${item.slug}`} className={`group flex h-full min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl p-5 md:min-h-[260px] md:p-7 ${tints[item.icon]}`}>
                <span className="text-lg font-semibold leading-snug md:text-[22px]">{item.name}</span>
                <Icon name={item.icon} className="-mb-3 -mr-3 h-24 w-24 self-end transition-transform duration-300 group-hover:-translate-y-2 md:h-32 md:w-32" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f5f5f7] py-20 md:py-28">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>How it works</h2>
          <ol className="steps relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C93C0A] text-4xl font-semibold text-white">{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-[#1d1d1f]">{step.title}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed text-[#424245]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-20 md:py-28`}>
        <h2 className={`${h2} mx-auto max-w-3xl text-center`}>A real office in China. A real office in Addis Ababa.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            { city: 'Yiwu, China', address: site.chinaAddress, Scene: China, tint: 'bg-[#FFE6D8]' },
            { city: 'Addis Ababa, Ethiopia', address: site.ethiopiaAddress, Scene: Ethiopia, tint: 'bg-[#E2ECFF]' },
          ].map(({ city, address, Scene, tint }) => (
            <div key={city} className={`flex flex-col overflow-hidden rounded-3xl pt-8 ${tint}`}>
              <h3 className="px-7 text-2xl font-semibold tracking-tight text-[#1d1d1f]">{city}</h3>
              <p className="mt-2 px-7 text-[17px] leading-relaxed text-[#424245]">{address}</p>
              <Scene className="mt-auto w-full pt-10" />
            </div>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/about-us" className={textLink}>About Beyliana ›</Link></p>
      </section>

      <section className="closing relative overflow-hidden bg-[#001a4d] px-5 pb-60 pt-20 text-center text-white md:pb-72 md:pt-28">
        <h2 className="text-3xl font-semibold tracking-tight md:text-[44px] md:leading-[1.1]">What are you looking for?</h2>
        <p className="mt-4 text-lg text-gray-200 md:text-[21px]">Send us a photo. We will start looking.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={whatsappLink('Hi Beyliana, I am looking for a product from China.')} target="_blank" rel="noopener noreferrer" className={buttonWhatsApp}>Send on WhatsApp</a>
          <Link href="/contact" className="inline-block py-1 text-[17px] font-medium text-[#A9C7FF] hover:underline">WeChat, phone and email ›</Link>
        </div>
      </section>
    </>
  );
}
