import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import WeChatCard from '@/components/WeChatCard';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/am', languages: { en: '/', am: '/am', 'zh-CN': '/zh', 'x-default': '/' } },
  title: 'Beyliana | በቻይና የምርት ፍለጋና ግዢ ወኪል ለኢትዮጵያ',
  description: 'Beyliana ለኢትዮጵያ ንግዶች በቻይና ፋብሪካ ይፈልጋል፣ በዋጋ ይደራደራል፣ ጥራት ይፈትሻል፣ ምርቱንም ወደ ኢትዮጵያ ያደርሳል።',
};

const products = [
  { icon: 'car' as const, name: 'ኤሌክትሪክ መኪናዎች' },
  { icon: 'tiles' as const, name: 'የግንባታና የፊኒሺንግ ዕቃዎች' },
  { icon: 'furniture' as const, name: 'የቤትና የቢሮ ፈርኒቸር' },
  { icon: 'machine' as const, name: 'ማሽነሪዎች' },
  { icon: 'phone' as const, name: 'ኤሌክትሮኒክስ' },
  { icon: 'shirt' as const, name: 'ጨርቃ ጨርቅና አልባሳት' },
  { icon: 'factory' as const, name: 'ጥሬ ዕቃዎች' },
  { icon: 'bag' as const, name: 'ከዪው ገበያ የተለያዩ ዕቃዎች' },
];

const guideHref = '/am/import-from-china';

const steps = [
  { title: 'የሚፈልጉትን ይንገሩን', text: 'ፎቶ፣ ሊንክ ወይም የምርቱን ዝርዝር ከብዛቱና ከሚፈልጉት ዋጋ ጋር ይላኩልን።' },
  { title: 'ፋብሪካውን እንፈልጋለን', text: 'አቅራቢዎችን እናጣራለን፣ እናወዳድራለን፣ በቻይንኛም እንደራደራለን።' },
  { title: 'ምርቱን ያጸድቃሉ', text: 'ማምረት ከመጀመሩ በፊት ናሙናውን፣ ፎቶውንና ዋጋውን ያያሉ።' },
  { title: 'ፈትሸን እናደርሳለን', text: 'ዕቃውን በቻይና ፈትሸን ወደ ኢትዮጵያ እንዲደርስ እናደርጋለን።' },
];

export default function AmharicPage() {
  return (
    <div lang="am">
      <section className="text-[#1d1d1f] py-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-semibold leading-snug max-w-4xl mx-auto">ከቻይና እኛ እንፈልጋለን፤ በኢትዮጵያ እርስዎ ይሸጣሉ</h1>
        <p className="mt-6 text-lg text-[#424245] max-w-3xl mx-auto leading-loose">Beyliana ለኢትዮጵያ ንግዶች በቻይና ተስማሚ ፋብሪካ ይፈልጋል፣ በዋጋ ይደራደራል፣ ጥራት ይፈትሻል፣ ምርቱንም ወደ ኢትዮጵያ ያደርሳል። ቡድናችን በቻይና ዪው ከተማ ይሠራል፤ በአዲስ አበባም ቢሮ አለን።</p>
        <a href={whatsappLink('ሰላም Beyliana፣ ከቻይና ምርት እንድትፈልጉልኝ እፈልጋለሁ።')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-[#C93C0A] px-7 py-3.5 text-lg font-medium text-white hover:bg-[#A83208]">በዋትስአፕ ይጠይቁን</a>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-8">የምንፈልጋቸው ምርቶች</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((item) => (
              <div key={item.name} className="rounded-3xl bg-[#f5f5f7] p-6">
                <Icon name={item.icon} />
                <h3 className="mt-3 text-lg font-semibold text-[#1d1d1f]">{item.name}</h3>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg"><Link href={guideHref} className="font-medium text-[#0B4AB3] hover:underline">ከቻይና ዕቃ እንዴት ማስመጣት ይቻላል? መመሪያውን ያንብቡ ›</Link></p>
          <p className="mt-3 text-lg"><Link href="/am/calculator" className="font-medium text-[#0B4AB3] hover:underline">ጠቅላላ ወጪውን በብር ያስሉ ›</Link></p>
          <p className="mt-3 text-lg"><Link href="/am/faq" className="font-medium text-[#0B4AB3] hover:underline">ተደጋግመው የሚጠየቁ ጥያቄዎች ›</Link></p>
          <p className="mt-3 text-lg"><Link href="/am/customs-tariff-2027" className="font-medium text-[#0B4AB3] hover:underline">አዲሱ የጉምሩክ ታሪፍ፦ ዕቃዎን ይፈልጉ ›</Link></p>
        </div>
      </section>
      <section className="py-20 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold mb-8">እንዴት እንሠራለን?</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="text-5xl font-semibold text-[#C93C0A]">{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-[#424245] leading-loose">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div className="text-[#424245] text-lg space-y-3">
            <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-5">ያግኙን</h2>
            <p>ስልክና ዋትስአፕ፦ <a className="underline" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></p>
            <p className="break-all">ኢሜይል፦ <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>አዲስ አበባ፦ {site.ethiopiaAddress}</p>
            <p><Link href="/quote" className="font-medium text-[#0B4AB3] hover:underline">የምርት መጠየቂያ ቅጽ (በእንግሊዝኛ)</Link></p>
          </div>
          <WeChatCard />
        </div>
      </section>
    </div>
  );
}
