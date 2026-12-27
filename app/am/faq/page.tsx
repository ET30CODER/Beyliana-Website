import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { whatsappLink } from '@/lib/site';
import { buttonWhatsApp, textLink } from '@/lib/ui';

const title = 'ከቻይና ዕቃ ማስመጣት፦ ጥያቄና መልስ';
const description = 'ከቻይና ወደ ኢትዮጵያ ዕቃ ስለማስመጣት የሚጠየቁ ጥያቄዎች፦ የአስመጪነት ፈቃድ፣ ቀረጥና ግብር፣ ክፍያ፣ አሊባባ፣ የዪው ገበያ፣ ኤሌክትሪክ መኪናና መጓጓዣ።';

export const metadata: Metadata = {
  title: `${title} | Beyliana`, description,
  alternates: { canonical: '/am/faq', languages: { en: '/faq', am: '/am/faq' } },
};

type Item = { q: string; a: string; link?: { href: string; text: string } };
const groups: { title: string; items: Item[] }[] = [
  { title: 'ለመጀመር', items: [
    { q: 'ከቻይና ዕቃ እንዴት ማስመጣት እችላለሁ?', a: 'መጀመሪያ ምርቱን ይምረጡ። አቅራቢውን ያጣሩ፣ ጠቅላላ ወጪውን ያስሉ፣ ፕሮፎርማ ኢንቮይስም ይቀበሉ። ዕቃው ከመጫኑ በፊት ባንክዎ ግዢውን ማጽደቅ አለበት። ከዚያ ዕቃው ተመርቶ ይመረመራል፣ ይጫናል፣ ቀረጥ ተከፍሎም ከጉምሩክ ይወጣል።', link: { href: '/am/import-from-china', text: 'ደረጃ በደረጃ መመሪያውን ያንብቡ' } },
    { q: 'የአስመጪነት ፈቃድ እንዴት አወጣለሁ?', a: 'ንግድዎን ያስመዝግቡ፣ የግብር ከፋይ መለያ ቁጥር (TIN) ያውጡ፣ ከዚያ በመንግሥት የኢ-ትሬድ ድረ ገጽ (etrade.gov.et) ያመልክቱ። የአስመጪና የላኪ ፈቃድ የሚሰጠው በንግድና ቀጣናዊ ትስስር ሚኒስቴር ነው። ፈቃዱ ማስመጣት የሚፈልጉትን የዕቃ ዓይነት መሸፈኑን ያረጋግጡ።' },
    { q: 'ያለ አስመጪነት ፈቃድ ከቻይና ማስመጣት እችላለሁ?', a: 'ለሽያጭ የሚሆን ዕቃ ለማስመጣት ፈቃድ ያስፈልጋል። ፈቃድ ከሌለዎት፣ ፈቃድ ካለው አስመጪ ድርጅት ጋር መሥራት ይችላሉ። ለግል አገልግሎት የሚሆኑ ዕቃዎች የተለየ ደንብ አላቸው።' },
    { q: 'ከቻይና ማስመጣት ለመጀመር ስንት ብር ያስፈልጋል?', a: 'የተወሰነ መጠን የለም። እንደ ልብስ፣ ሴራሚክና ፈርኒቸር ያሉ ከፍተኛ ቀረጥ ያላቸው ዕቃዎች ኢትዮጵያ እስኪደርሱ በቻይና ካላቸው ዋጋ ወደ ሁለት እጥፍ ሊያስወጡ ይችላሉ። ለምሳሌ በቻይና 2,000 ዶላር የሆነ ቲሸርት ከመጓጓዣና ከግብር ጋር ወደ 4,000 ዶላር ይደርሳል።', link: { href: '/am/calculator', text: 'የእርስዎን ዕቃ ወጪ በብር ያስሉ' } },
    { q: 'ለራሴ ስልክ ወይም ላፕቶፕ ከቻይና ይዤ መምጣት እችላለሁ?', a: 'አዎ። አንድ መንገደኛ ለግል አገልግሎቱ ሁለት ሞባይል ስልክና አንድ ላፕቶፕ ያለ ቀረጥ ይዞ መግባት ይችላል። ከዚህ በላይ ከሆነ ቀረጥ ይከፈላል። ለሽያጭ የሚሆን ዕቃ ግን መደበኛውን የማስመጣት ሂደት ይከተላል።' },
  ] },
  { title: 'ቀረጥ፣ ግብርና ክፍያ', items: [
    { q: 'ከቻይና ለሚመጣ ዕቃ ቀረጥ ስንት ነው?', a: 'የጉምሩክ ቀረጥ እንደ ዕቃው ዓይነት 0%፣ 5%፣ 15%፣ 25% ወይም 35% ነው። በተጨማሪም 15% ቫት፣ 3% ቅድመ ግብር፣ እንዲሁም 10% ሱር ታክስ ወይም 3% የማኅበራዊ ልማት ቀረጥ ይከፈላል። ሁሉም ሲደመር ለሶላር ፓነልና ለብዙ ማሽነሪዎች ወደ 27%፣ ለስልክ 39%፣ ለሴራሚክና ለፈርኒቸር 74% ያህል ነው።', link: { href: '/am/calculator', text: 'ቀረጡን ያስሉ' } },
    { q: 'አዲሱ የጉምሩክ ታሪፍ ምን ቀየረ?', a: 'የገንዘብ ሚኒስቴር ታኅሣሥ 13 ቀን 2019 ዓ.ም. አዲስ የቀረጥ መጠን አውጥቷል። ከተፈረመ ከአሥር የሥራ ቀናት በኋላ ተግባራዊ ይሆናል። ብዙ ማሽነሪዎችና የሶላር ዕቃዎች 5%፣ አዲስ ኤሌክትሪክ መኪና 15%፣ የልብስ ማጠቢያ ማሽን 25%፣ አዲስ ሃይብሪድ መኪና 35% ይከፍላሉ።', link: { href: '/blog/ethiopia-new-customs-tariff-2027', text: 'ዝርዝሩን ይመልከቱ (በእንግሊዝኛ)' } },
    { q: 'ለቻይና አቅራቢ እንዴት እከፍላለሁ?', a: 'ክፍያው በኢትዮጵያ ባንክ በኩል ነው። እርስዎ ለባንኩ በብር ይከፍላሉ፤ ባንኩ ደግሞ ለአቅራቢው በውጭ ምንዛሪ ይከፍላል። የተለመዱት መንገዶች ሌተር ኦፍ ክሬዲት (LC) እና ካሽ አጌንስት ዶክመንትስ (CAD) ናቸው። በቅድሚያ በባንክ ማስተላለፍ (TT) የሚቻለው ለአንድ ግዢ እስከ 50,000 ዶላር ነው።' },
    { q: 'ፍራንኮ ቫሉታ ምንድን ነው?', a: 'ከኢትዮጵያ ባንክ የውጭ ምንዛሪ ሳይገዙ ዕቃ ማስመጣት ማለት ነው። ከግንቦት 21 ቀን 2018 ዓ.ም. ጀምሮ በብሔራዊ ባንክ መመሪያ የተዘረዘሩ ብቻ ይጠቀሙበታል። ስለዚህ ከማዘዝዎ በፊት ባንክዎን ይጠይቁ።' },
  ] },
  { title: 'በቻይና መግዛት', items: [
    { q: 'ከኢትዮጵያ ሆኜ ከአሊባባ መግዛት እችላለሁ?', a: 'አዎ። በአሊባባ ላይ ያሉ አቅራቢዎች ወደ ውጭ አገር ይልካሉ። ነገር ግን የሚያዩት ዋጋ ብዙ ጊዜ መጓጓዣንና የኢትዮጵያን ግብር አይጨምርም። ከመክፈልዎ በፊት አቅራቢውን ያጣሩና ናሙና ይዘዙ። እኛም አቅራቢውን በቻይና አጣርተን ዕቃውን እንመረምራለን።' },
    { q: 'በዪው ገበያ ምን ማግኘት ይቻላል?', a: 'ዪው በዓለም ካሉት ትልልቅ የጅምላ ገበያዎች አንዱ ነው። የቤት ዕቃዎች፣ መጫወቻዎች፣ ጌጣጌጦች፣ የጽሕፈት መሣሪያዎች፣ ቦርሳዎችና ሌሎች ብዙ ዕቃዎች ይገኛሉ። ከተለያዩ ሱቆች የገዙትን በአንድ ጭነት ማምጣት ይቻላል። የቻይና ቢሯችን የሚገኘው በዪው ነው።' },
    { q: 'ወደ ቻይና ሳልሄድ ማዘዝ እችላለሁ?', a: 'አዎ። ፎቶ፣ ቪዲዮ፣ ዋጋና ናሙና እንልክልዎታለን። እርስዎ ምርቱን ካጸደቁ በኋላ ምርቱን እንከታተላለን፣ ከመጫኑ በፊትም እንመረምራለን።' },
    { q: 'ለንግድ ወደ ቻይና ለመሄድ ቪዛ ያስፈልጋል?', a: 'አዎ። የኢትዮጵያ ፓስፖርት ያለው ሰው ከመጓዙ በፊት ቪዛ ማግኘት አለበት። ለንግድ ጉዞ የተለመደው የንግድ ቪዛ (M) ነው፤ አብዛኛውን ጊዜ ከቻይና የግብዣ ደብዳቤ ይጠይቃል። በአዲስ አበባ በሚገኘው የቻይና ኤምባሲ በኩል ያመልክቱ።' },
  ] },
  { title: 'ኤሌክትሪክ መኪናና መጓጓዣ', items: [
    { q: 'ከቻይና ኤሌክትሪክ መኪና ለማስመጣት ቀረጥ ስንት ነው?', a: 'አዲስና ሙሉ በሙሉ የተገጣጠመ ኤሌክትሪክ መኪና 15% የጉምሩክ ቀረጥ ይከፍላል። ከቫት፣ ከቅድመ ግብርና ከማኅበራዊ ልማት ቀረጥ ጋር ሁሉም ሲደመር ወደ 39% ይሆናል። ያገለገለ ኤሌክትሪክ መኪና ቀረጡ 25% ነው።', link: { href: '/am/calculator', text: 'የመኪናውን ጠቅላላ ወጪ ያስሉ' } },
    { q: 'የነዳጅ መኪና ማስመጣት ይቻላል?', a: 'የቤንዚንና የናፍጣ መኪናዎችን ማስመጣት ከ2016 ዓ.ም. ጀምሮ ቆሟል። በባትሪ ብቻ የሚሠሩ ኤሌክትሪክ መኪናዎች ይፈቀዳሉ። ሃይብሪድ ከማዘዝዎ በፊት ጉምሩክን ይጠይቁ።' },
    { q: 'ዕቃ ከቻይና ኢትዮጵያ ለመድረስ ስንት ቀን ይፈጃል?', a: 'በባሕር እስከ ጅቡቲ ከ22 እስከ 40 ቀን ያህል ይወስዳል። ወደ ሞጆ ወይም አዲስ አበባ ለማጓጓዝና ከጉምሩክ ለማውጣት ተጨማሪ ከ10 እስከ 20 ቀን ሊወስድ ይችላል። በአየር ጉዞው ጥቂት ቀናት ብቻ ነው።' },
    { q: 'በአየር ጭነት የአንድ ኪሎ ዋጋ ስንት ነው?', a: 'በ2026 እ.ኤ.አ. ከ100 ኪሎ በላይ ለሆነ ጭነት ከቻይና እስከ አዲስ አበባ በኪሎ ከ4 እስከ 8 ዶላር ያህል ነበር። ትንሽ ጭነት በኪሎ የበለጠ ያስከፍላል። ቀረጥና ግብር ለብቻው ነው።' },
    { q: 'ሙሉ ኮንቴይነር ካልሞላሁስ?', a: 'ችግር የለም። ዕቃዎ ከሌሎች ሰዎች ዕቃ ጋር በአንድ ኮንቴይነር ሊጫን ይችላል። እርስዎ የሚከፍሉት ዕቃዎ ለያዘው ቦታ ብቻ ነው።' },
  ] },
];

export default function AmharicFaq() {
  return (
    <div lang="am">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'am', dateModified: '2026-12-27', mainEntity: groups.flatMap((group) => group.items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }))) }} />
      <PageHero title={title} subtitle="ነጋዴዎች በብዛት ለሚጠይቋቸው ጥያቄዎች ግልጽ መልስ።" />
      <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        {groups.map((group) => (
          <section key={group.title} className="mb-14">
            <h2 className="mb-4 text-3xl font-semibold text-[#1d1d1f]">{group.title}</h2>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {group.items.map((item) => (
                <details key={item.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-lg font-semibold leading-relaxed text-[#1d1d1f]">{item.q}</h3>
                    <span aria-hidden="true" className="text-3xl font-light leading-none text-[#5f5f64] group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-6 pr-8 text-[17px] leading-loose text-[#424245]">
                    <p>{item.a}</p>
                    {item.link && <Link href={item.link.href} className={`${textLink} mt-2`}>{item.link.text} ›</Link>}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        <section className="rounded-3xl bg-[#f5f5f7] p-8 text-center">
          <h2 className="text-2xl font-semibold text-[#1d1d1f]">ሌላ ጥያቄ አለዎት?</h2>
          <a href={whatsappLink('ሰላም Beyliana፣ ከቻይና ዕቃ ስለማስመጣት ጥያቄ አለኝ።')} target="_blank" rel="noopener noreferrer" className={`${buttonWhatsApp} mt-5`}>በዋትስአፕ ይጠይቁን</a>
        </section>
        <p className="mt-8 text-center"><Link href="/faq" lang="en" hrefLang="en" className={textLink}>More questions in English ›</Link></p>
      </div>
    </div>
  );
}
