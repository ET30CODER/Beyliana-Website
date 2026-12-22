import type { Metadata } from 'next';
import Link from 'next/link';
import WeChatCard from '@/components/WeChatCard';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/am', languages: { en: '/', am: '/am', 'zh-CN': '/zh', 'x-default': '/' } },
  title: 'Beyliana | በቻይና የምርት ፍለጋና ግዢ ወኪል ለኢትዮጵያ',
  description: 'Beyliana ለኢትዮጵያ ንግዶች በቻይና ፋብሪካ ይፈልጋል፣ በዋጋ ይደራደራል፣ ጥራት ይፈትሻል፣ ምርቱንም ወደ ኢትዮጵያ ያደርሳል።',
};

const products = [
  { icon: '🚘', name: 'ኤሌክትሪክ መኪናዎች' },
  { icon: '🧱', name: 'የግንባታና የፊኒሺንግ ዕቃዎች' },
  { icon: '🛋️', name: 'የቤትና የቢሮ ፈርኒቸር' },
  { icon: '🏗️', name: 'ማሽነሪዎች' },
  { icon: '📱', name: 'ኤሌክትሮኒክስ' },
  { icon: '👕', name: 'ጨርቃ ጨርቅና አልባሳት' },
  { icon: '🏭', name: 'ጥሬ ዕቃዎች' },
  { icon: '🛍️', name: 'ከዪው ገበያ የተለያዩ ዕቃዎች' },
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
      <section className="bg-gradient-to-br from-[#001a4d] to-[#003080] text-white py-20 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold leading-snug max-w-4xl mx-auto">ከቻይና እኛ እንፈልጋለን፤ በኢትዮጵያ እርስዎ ይሸጣሉ</h1>
        <p className="mt-6 text-lg text-gray-200 max-w-3xl mx-auto leading-loose">Beyliana ለኢትዮጵያ ንግዶች በቻይና ተስማሚ ፋብሪካ ይፈልጋል፣ በዋጋ ይደራደራል፣ ጥራት ይፈትሻል፣ ምርቱንም ወደ ኢትዮጵያ ያደርሳል። ቡድናችን በቻይና ዪው ከተማ ይሠራል፤ በአዲስ አበባም ቢሮ አለን።</p>
        <a href={whatsappLink('ሰላም Beyliana፣ ከቻይና ምርት እንድትፈልጉልኝ እፈልጋለሁ።')} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-lg bg-[#F05A28] px-8 py-4 text-lg font-bold hover:bg-[#d94e1f]">በዋትስአፕ ይጠይቁን</a>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#002060] mb-8">የምንፈልጋቸው ምርቶች</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((item) => (
              <div key={item.name} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                <span className="text-4xl" aria-hidden="true">{item.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-[#002060]">{item.name}</h3>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg"><Link href={guideHref} className="font-bold text-[#002060] underline">ከቻይና ዕቃ እንዴት ማስመጣት ይቻላል? መመሪያውን ያንብቡ</Link></p>
        </div>
      </section>
      <section className="py-16 bg-[#002060] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">እንዴት እንሠራለን?</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F05A28] text-xl font-bold">{index + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-gray-300 leading-loose">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div className="text-gray-700 text-lg space-y-3">
            <h2 className="text-3xl font-bold text-[#002060] mb-5">ያግኙን</h2>
            <p>ስልክና ዋትስአፕ፦ <a className="underline" href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></p>
            <p className="break-all">ኢሜይል፦ <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>አዲስ አበባ፦ {site.ethiopiaAddress}</p>
            <p><Link href="/quote" className="font-bold text-[#002060] underline">የምርት መጠየቂያ ቅጽ (በእንግሊዝኛ)</Link></p>
          </div>
          <WeChatCard />
        </div>
      </section>
    </div>
  );
}
