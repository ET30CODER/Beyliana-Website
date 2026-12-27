import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { site, whatsappLink } from '@/lib/site';

const title = 'ከቻይና ዕቃ እንዴት ማስመጣት ይቻላል? ደረጃ በደረጃ';
const description = 'ከቻይና ወደ ኢትዮጵያ ዕቃ ለማስመጣት የሚያስፈልጉ ደረጃዎች፦ አቅራቢ መምረጥ፣ የባንክ ፈቃድ፣ ክፍያ፣ የጥራት ምርመራ፣ መጓጓዣ፣ ጉምሩክና ግብር።';

export const metadata: Metadata = { title: `${title} | Beyliana`, description, alternates: { canonical: '/am/import-from-china' }, openGraph: { title, description, url: '/am/import-from-china', images: ['/images/share-card.png'] } };

const steps = [
  { title: '1. ምርቱን በግልጽ ይወስኑ', text: ['የምርቱን ፎቶ፣ መጠን፣ ቁሳቁስ፣ ቀለምና ብዛት ይጻፉ። “ጥሩ ጥራት” ከማለት ይልቅ የሚፈልጉትን በቁጥር ይግለጹ። ይህ ከተለያዩ ፋብሪካዎች የሚመጣን ዋጋ በትክክል ለማወዳደር ይረዳል።'] },
  { title: '2. አቅራቢ ይምረጡ', text: ['አሊባባ፣ 1688፣ የዪው ገበያ እና የካንቶን ንግድ ትርዒት የተለመዱ አማራጮች ናቸው። 1688 በቻይንኛ የሚሠራና ለአገር ውስጥ ገበያ የተዘጋጀ ስለሆነ ብዙ ጊዜ በቻይና የሚገኝ ወኪል ያስፈልገዋል።', 'የንግድ ፈቃዱን ይመልከቱ፣ ምርቱን ራሱ እንደሚያመርት ይጠይቁ፣ ናሙናም ይዘዙ።'] },
  { title: '3. ሙሉ ወጪውን ያስሉ', text: ['የምርቱ ዋጋ ብቻ በቂ አይደለም። የመጓጓዣ፣ የመድን፣ የቀረጥ፣ የቫት፣ የሱር ታክስ፣ የወደብና የአገር ውስጥ ማጓጓዣ ወጪዎችን ይጨምሩ።', 'የጉምሩክ ቀረጥ እንደ ምርቱ ዓይነት 0%፣ 5%፣ 15%፣ 25% ወይም 35% ነው። ቫት 15%፣ ቅድመ ግብር ደግሞ 3% ነው። በተጨማሪም 10% ሱር ታክስ ወይም 3% የማኅበራዊ ልማት ቀረጥ ይከፈላል። ለምሳሌ ለሴራሚክና ለፈርኒቸር ቀረጡ 35% ሲሆን፣ ለሶላር ፓነል 5% ነው።'] },
  { title: '4. ከባንክዎ ጋር ይነጋገሩ', text: ['ዕቃው ከመጫኑ በፊት የግዢ ትዕዛዙ በባንክ መጽደቅ አለበት። ባንኩ አብዛኛውን ጊዜ የንግድ ፈቃድ፣ ፕሮፎርማ ኢንቮይስና የአገር ውስጥ የመድን ሰነድ ይጠይቃል።', 'የተለመዱ የክፍያ መንገዶች ሌተር ኦፍ ክሬዲት (LC) እና ካሽ አጌንስት ዶክመንትስ (CAD) ናቸው።'] },
  { title: '5. ከመጫኑ በፊት ጥራቱን ያስመርምሩ', text: ['ብዛቱን፣ መጠኑን፣ ቀለሙን፣ አሠራሩንና ማሸጊያውን ያረጋግጡ። ችግር ካለ በቻይና እያለ ማስተካከል ቀላል ነው።'] },
  { title: '6. መጓጓዣውን ይምረጡ', text: ['ለከባድና ለብዙ ዕቃ የባሕር ጭነት ዋጋው ዝቅተኛ ነው። ዕቃው በጅቡቲ በኩል ወደ ሞጆ ደረቅ ወደብ ይመጣል። ለአስቸኳይና ለቀላል ዕቃ የአየር ጭነት ይመረጣል።', 'ኮንቴይነር የማይሞላ ዕቃ ካለዎት ከሌሎች ጋር በጋራ (LCL) መጫን ይችላሉ።'] },
  { title: '7. ጉምሩክ አጽድተው ዕቃውን ይረከቡ', text: ['ኢንቮይስ፣ ፓኪንግ ሊስት፣ ቢል ኦፍ ሌዲንግና የሥሪት አገር ምስክር ወረቀት እርስ በርስ መመሳሰል አለባቸው። በሰነዶች መካከል ያለ ልዩነት ዕቃውን ሊያዘገይ ይችላል።'] },
];

export default function AmharicGuide() {
  return (
    <article lang="am">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'am', datePublished: '2026-12-22', author: { '@id': `${site.url}/#organization` }, publisher: { '@id': `${site.url}/#organization` }, image: `${site.url}/images/share-card.png`, mainEntityOfPage: `${site.url}/am/import-from-china` }} />
      <header className="text-[#1d1d1f] py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold leading-snug max-w-4xl mx-auto">{title}</h1>
        <p className="mt-5 text-lg text-[#424245] max-w-3xl mx-auto leading-loose">ለመጀመሪያ ጊዜ ከቻይና ለሚያስመጡ የኢትዮጵያ ነጋዴዎች የተዘጋጀ ቀላል መመሪያ።</p>
      </header>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-lg text-[#424245] leading-loose">
        {steps.map((step) => (
          <section key={step.title} className="mb-10"><h2 className="text-2xl font-semibold text-[#1d1d1f] mb-3">{step.title}</h2>{step.text.map((text) => <p key={text} className="mb-3">{text}</p>)}</section>
        ))}
        <section className="rounded-3xl bg-[#f5f5f7] p-7">
          <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-3">እኛ እንዴት እንረዳዎታለን?</h2>
          <p>Beyliana በቻይና ዪው ከተማ ቢሮ አለው። ምርቱን እንፈልጋለን፣ ፋብሪካውን እናጣራለን፣ በዋጋ እንደራደራለን፣ ጥራቱን እንመረምራለን፣ ወደ ኢትዮጵያ እንዲደርስም እናደርጋለን።</p>
          <a href={whatsappLink('ሰላም Beyliana፣ ከቻይና ዕቃ ማስመጣት እፈልጋለሁ።')} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full bg-[#C93C0A] px-6 py-3 font-medium text-white">በዋትስአፕ ይጠይቁን</a>
        </section>
        <p className="mt-8"><Link href="/am/faq" className="text-[#0B4AB3] hover:underline">ተደጋግመው የሚጠየቁ ጥያቄዎች</Link> · <Link href="/am" className="text-[#0B4AB3] hover:underline">ስለ አገልግሎታችን በአማርኛ</Link> · <Link href="/blog/how-to-import-from-china-to-ethiopia" className="text-[#0B4AB3] hover:underline" lang="en">Read in English</Link></p>
      </div>
    </article>
  );
}
