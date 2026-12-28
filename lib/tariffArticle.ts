import type { Lang } from '@/lib/i18n/routes';
import { taxes, USD_TO_ETB } from '@/lib/landed';

const short = (value: number) => Math.round(value / 1000).toLocaleString('en-US');
const example = (cif: number, duty: number) => {
  const surtax = duty >= 25 ? 10 : 0;
  const result = taxes(cif, { duty, excise: 0, surtax });
  return { cif: `$${cif.toLocaleString('en-US')}`, birr: `${short(result.total * USD_TO_ETB)},000` };
};
const digger = example(30000, 5);
const panels = example(7000, 5);
const car = example(15000, 15);
const washer = example(10000, 25);

export type Block = { h: string; p?: string[]; ul?: string[]; table?: { head: string[]; rows: string[][] } };
export type TariffText = {
  title: string; meta: string; subtitle: string; byline: string; searchTitle: string;
  pdfTitle: string; pdfText: string; blocks: Block[]; faqTitle: string; faqs: { q: string; a: string }[];
  askTitle: string; askText: string; wa: string; waMessage: string; wechatTitle: string; wechatText: string; calc: string; sources: string;
};

export const tariffText: Record<Lang, TariffText> = {
  en: {
    title: 'New Customs Tariff in Ethiopia: What Importers Pay From January 2027',
    meta: 'Search your product and see the new customs duty in Ethiopia from January 2027: machines, solar, electric and hybrid cars, steel, plastic, washing machines.',
    subtitle: 'Search your product and see the new duty. All 614 HS codes from the Ministry of Finance letter, in plain words.',
    byline: 'Beyliana Team. Updated 27 December 2026.',
    searchTitle: 'What will I pay for my product?',
    pdfTitle: 'Download the short version', pdfText: 'Two pages. Free. Easy to share on Telegram and WhatsApp.',
    blocks: [
      { h: 'The short answer', p: ['On 22 December 2026 (13 Tahsas 2019 in the Ethiopian calendar) the Ministry of Finance signed new customs duty rates. They start in early January 2027. The goal is to help factories and assemblers inside Ethiopia. Machines and materials for local production pay a low rate. Finished goods pay more.'],
        table: { head: ['Product', 'New duty'], rows: [['Many factory and building machines', '5%'], ['Solar panels, solar inverters and solar batteries', '5%'], ['Electric car, new', '15%'], ['Electric car, used', '25%'], ['Hybrid car, new or used', '35%'], ['Washing machine', '25%'], ['Hot-rolled steel in coils', '5%'], ['Plastic film in rolls, not printed', '5%'], ['Computer monitors, keyboards and hard disks', '5%']] } },
      { h: 'When do the new rates start?', p: ['Ten working days after the letter was signed. By our count that is around 6 January 2027 (28 Tahsas 2019). Ask your customs broker to confirm the exact day.', 'What matters is the day customs accepts your declaration. It is not the day you paid the supplier or the day the ship left China. If your goods are at sea now, plan with the new rates.'] },
      { h: 'Real examples in birr', p: [`Duty is only one part. The last column includes VAT, withholding tax, and the social welfare levy or surtax. Exchange rate: ${USD_TO_ETB} birr for one dollar. "Value" means goods plus transport and insurance.`],
        table: { head: ['Product', 'Value', 'Duty', 'All taxes in birr'], rows: [['One excavator', digger.cif, '5%', digger.birr], ['100 solar panels', panels.cif, '5%', panels.birr], ['One new electric car', car.cif, '15%', car.birr], ['A load of washing machines', washer.cif, '25%', washer.birr]] } },
      { h: 'What really changed?', p: ['The letter shows only the new rates. It does not print the old ones, so be careful with posts that say everything went up or down. This is what we could compare:'], ul: ['Electric cars: no change for new cars. The rates of 15% for fully built, 5% for SKD kits and free for CKD kits were already used before.', 'Solar panels, excavators, loaders and bulldozers: a public tariff list that we checked earlier in December showed 0%. The new rate is 5%.', 'Sugar: an earlier excise tax exemption has ended.', 'Goods used only to change a fuel vehicle to LPG gas: free from duty and all taxes, when approved by the Ministry of Industry.'] },
      { h: 'Cars: which rate is mine?', p: ['Look at how the car moves and how it is charged. This decides the rate.'], table: { head: ['Type of car', 'New, fully built', 'Used'], rows: [['Only a battery, no engine. Example: BYD Seagull, BYD Atto 3', '15%', '25%'], ['Electric motor drives the car, a small engine only charges the battery', '25%', '35%'], ['Hybrid or plug-in hybrid: engine and electric motor both drive the car', '35%', '35%']] } },
      { h: 'A duty rate is not an import permit', p: ['Petrol and diesel cars are still not allowed. The letter gives a rate for hybrid cars, but that does not mean your hybrid will be accepted. Get a written answer from customs before you pay for one.'] },
      { h: 'SKD and CKD: why kits pay less', p: ['CKD means the product comes completely in parts. SKD means it comes partly built. Both are for assembly in Ethiopia by a local industry. This is the biggest message of the letter: assemble here and pay less.'], table: { head: ['Product', 'CKD', 'SKD', 'Finished'], rows: [['Electric car', 'Free', '5%', '15%'], ['Electric car with a charging engine', '5%', '15%', '25%'], ['Hybrid car', '15%', '25%', '35%'], ['Washing machine', '5%', '15%', '25%']] } },
      { h: 'Steel: the shape decides the rate', p: ['Steel is where most mistakes will happen. The same metal can pay 5% or 35%.'], ul: ['Hot-rolled in coils: 5%. The same steel as cut sheets: 15%', 'Cold-rolled in coils: 15%. As cut sheets: 25%', 'U, I, H, L and T sections: 25%', 'Steel wire: 25%', 'Narrow steel coated with zinc, tin or paint: 35%', 'Rebar in straight bars is not in this letter'] },
      { h: 'Plastic rolls and packaging', p: ['Print is important here. Plain film in rolls for local packaging factories pays 5%. Printed film is in the 35% group.'], ul: ['Plain film in rolls: 5%', 'Large tarpaulin rolls: 15%', 'Banner and sticker rolls: 25%', 'Other sheet, tape and printed film: 35%', 'Medicine bottles: free. Other plastic bottles: 35%'] },
      { h: 'From duty to total tax', p: ['Use this to make a quick estimate. It is for normal goods without excise tax. Cars can be different.'], table: { head: ['Customs duty', 'All taxes together'], rows: [['Free', 'about 21%'], ['5%', 'about 27%'], ['15%', 'about 39%'], ['25%', 'about 61%'], ['35%', 'about 74%']] } },
      { h: 'What to do now', ul: ['Search your product above and write down the eight-digit HS code.', 'Ask your customs broker if that code is right for your goods.', 'If your goods are on the way, calculate your selling price again.', 'If your supplier can send the goods in coils, in rolls without print, or as kits, compare the total cost.', 'Do not change the description on the invoice to get a lower rate. Customs checks the goods, and a wrong description can stop them.'] },
    ],
    faqTitle: 'Questions people ask',
    faqs: [
      { q: 'When does the new customs tariff start in Ethiopia?', a: 'It starts ten working days after 22 December 2026, which is early January 2027. It applies to customs declarations that are accepted after that day.' },
      { q: 'My goods are already on the way. Do I pay the old or the new rate?', a: 'It depends on the day customs accepts your declaration. If that is after the start day, the new rate applies, even if you paid the supplier before.' },
      { q: 'How much is the duty on an electric car now?', a: 'A new, fully built electric car pays 15% customs duty. A used one pays 25%. With VAT and the other taxes, a new electric car pays about 39% of its value including transport.' },
      { q: 'How much is the duty on a hybrid car?', a: 'New and used hybrid cars that arrive fully built pay 35%. Confirm with customs that the car can be imported before you order.' },
      { q: 'Are solar panels still duty free in Ethiopia?', a: 'No. In the new letter, solar panels pay 5% customs duty. Inverters and batteries designed for solar systems also pay 5%. With the other taxes, the total is about 27%.' },
      { q: 'Did the tax on phones, clothes, tiles or furniture change?', a: 'Not in this letter. Phones and laptops stay at 15% duty. Tiles, furniture and most clothes stay at 35%.' },
      { q: 'Does the letter change VAT or surtax?', a: 'No. The rates in the letter are customs duty. VAT, withholding tax, surtax and the social welfare levy follow their own rules. Because VAT is calculated after duty, a higher duty also makes the VAT higher.' },
      { q: 'My product is not in the letter. What do I pay?', a: 'Then this letter does not change it, and the rate in the existing tariff book continues.' },
      { q: 'I have an investment permit. Do I still pay the 5% on machines?', a: 'Investors may have separate duty-free rights for capital goods. The letter also moves some products from the special Classified List to the normal list. Ask the Ethiopian Investment Commission or your customs broker before you ship.' },
      { q: 'Where can I see the full letter?', a: 'It is a 35-page letter from the Ministry of Finance to the Ministry of Revenues and the Customs Commission, reference J/26/19. Our search box on this page covers every HS code in it.' },
    ],
    askTitle: 'Not sure about your product?', askText: 'Send a photo. We will help you find the right code, and a good supplier in China.', wa: 'Ask on WhatsApp', waMessage: 'Hi Beyliana, I read about the new customs tariff. My product is: ',
    wechatTitle: 'Scan with WeChat', wechatText: 'On a phone: save this code, open WeChat, tap Scan and choose it from your photos.', calc: 'Calculate your full cost in birr', sources: 'Sources',
  },
  am: {
    title: 'አዲሱ የኢትዮጵያ የጉምሩክ ታሪፍ 2019፦ ለዕቃዎ ስንት ይከፍላሉ?',
    meta: 'ዕቃዎን ይፈልጉና አዲሱን የጉምሩክ ቀረጥ ይመልከቱ፦ ማሽነሪ፣ ሶላር፣ ኤሌክትሪክና ሃይብሪድ መኪና፣ ብረት፣ ፕላስቲክና የልብስ ማጠቢያ ማሽን።',
    subtitle: 'ዕቃዎን ይፈልጉና አዲሱን ቀረጥ ይመልከቱ። በገንዘብ ሚኒስቴር ደብዳቤ ውስጥ ያሉት 614 HS ኮዶች በሙሉ በቀላል ቋንቋ።',
    byline: 'የ Beyliana ቡድን። የተሻሻለው ታኅሣሥ 18 ቀን 2019 ዓ.ም.',
    searchTitle: 'ለእኔ ዕቃ ስንት እከፍላለሁ?',
    pdfTitle: 'አጭሩን በPDF ያውርዱ', pdfText: 'ሁለት ገጽ ብቻ። በነፃ። በቴሌግራምና በዋትስአፕ ለማጋራት ቀላል።',
    blocks: [
      { h: 'አጭር መልስ', p: ['የገንዘብ ሚኒስቴር ታኅሣሥ 13 ቀን 2019 ዓ.ም. አዲስ የጉምሩክ ቀረጥ መጠን አውጥቷል። ተግባራዊ የሚሆነው ከተፈረመ ከአሥር የሥራ ቀናት በኋላ ነው። ዓላማው በኢትዮጵያ ውስጥ የሚያመርቱና የሚገጣጥሙ ድርጅቶችን ማገዝ ነው። ለአገር ውስጥ ምርት የሚያገለግሉ ማሽኖችና ጥሬ ዕቃዎች ዝቅተኛ ቀረጥ ይከፍላሉ። ያለቀላቸው ዕቃዎች ደግሞ የበለጠ ይከፍላሉ።'],
        table: { head: ['ዕቃ', 'አዲሱ ቀረጥ'], rows: [['ብዙ የፋብሪካና የግንባታ ማሽኖች', '5%'], ['ሶላር ፓነል፣ የሶላር ኢንቨርተርና ባትሪ', '5%'], ['ኤሌክትሪክ መኪና፣ አዲስ', '15%'], ['ኤሌክትሪክ መኪና፣ ያገለገለ', '25%'], ['ሃይብሪድ መኪና፣ አዲስ ወይም ያገለገለ', '35%'], ['የልብስ ማጠቢያ ማሽን', '25%'], ['በሙቀት የተዳመጠ ጥቅል ብረት', '5%'], ['ያልታተመ ጥቅል የፕላስቲክ ፊልም', '5%'], ['የኮምፒውተር ሞኒተር፣ ኪቦርድና ሃርድ ዲስክ', '5%']] } },
      { h: 'አዲሱ ቀረጥ መቼ ይጀምራል?', p: ['ደብዳቤው ከተፈረመ ከአሥር የሥራ ቀናት በኋላ ነው። በእኛ ቆጠራ ታኅሣሥ 28 ቀን 2019 ዓ.ም. አካባቢ ይሆናል። ትክክለኛውን ቀን ከጉምሩክ አስተላላፊዎ ያረጋግጡ።', 'ዋናው ጉዳይ ጉምሩክ ዲክላራሲዮንዎን የሚቀበልበት ቀን ነው። ለአቅራቢው የከፈሉበት ወይም መርከቡ ከቻይና የተነሳበት ቀን አይደለም። ዕቃዎ አሁን በመንገድ ላይ ከሆነ በአዲሱ ቀረጥ ያቅዱ።'] },
      { h: 'ምሳሌዎች በብር', p: [`የጉምሩክ ቀረጥ አንዱ ክፍል ብቻ ነው። በመጨረሻው ዓምድ ቫት፣ ቅድመ ግብር፣ እንዲሁም የማኅበራዊ ልማት ቀረጥ ወይም ሱር ታክስ ተካትተዋል። የምንዛሪ ዋጋ፦ 1 ዶላር በ${USD_TO_ETB} ብር። “ዋጋ” ማለት የዕቃው፣ የመጓጓዣውና የመድኑ ድምር ነው።`],
        table: { head: ['ዕቃ', 'ዋጋ', 'ቀረጥ', 'ሁሉም ግብር በብር'], rows: [['አንድ ኤክስካቫተር', digger.cif, '5%', digger.birr], ['100 ሶላር ፓነል', panels.cif, '5%', panels.birr], ['አንድ አዲስ ኤሌክትሪክ መኪና', car.cif, '15%', car.birr], ['የልብስ ማጠቢያ ማሽኖች', washer.cif, '25%', washer.birr]] } },
      { h: 'በትክክል ምን ተቀየረ?', p: ['ደብዳቤው አዲሱን መጠን ብቻ ያሳያል፤ የቀድሞውን አይጽፍም። ስለዚህ “ሁሉም ጨመረ” ወይም “ሁሉም ቀነሰ” የሚሉ ጽሑፎችን በጥንቃቄ ይመልከቱ። እኛ ማወዳደር የቻልነው ይህን ነው፦'], ul: ['ኤሌክትሪክ መኪና፦ ለአዲስ መኪና ለውጥ የለም። ለተገጣጠመ 15%፣ ለSKD 5%፣ ለCKD ነፃ የሚለው ከዚህ በፊትም ይሠራበት ነበር።', 'ሶላር ፓነል፣ ኤክስካቫተር፣ ሎደርና ቡልዶዘር፦ በታኅሣሥ መጀመሪያ ያየነው የታሪፍ ዝርዝር 0% ያሳይ ነበር። አዲሱ 5% ነው።', 'ስኳር፦ ከዚህ በፊት የነበረው የኤክሳይዝ ታክስ ነፃነት ተነስቷል።', 'የነዳጅ ተሽከርካሪን ወደ ጋዝ (LPG) ለመቀየር ብቻ የሚያገለግሉ ዕቃዎች፦ በኢንዱስትሪ ሚኒስቴር ሲፈቀድ ከቀረጥና ከማንኛውም ታክስ ነፃ ናቸው።'] },
      { h: 'መኪና፦ የእኔ የትኛው ነው?', p: ['መኪናው በምን እንደሚንቀሳቀስና ባትሪው እንዴት እንደሚሞላ ይመልከቱ። ቀረጡን የሚወስነው ይህ ነው።'], table: { head: ['የመኪናው ዓይነት', 'አዲስ፣ የተገጣጠመ', 'ያገለገለ'], rows: [['በባትሪ ብቻ የሚሠራ። ምሳሌ፦ BYD Seagull፣ BYD Atto 3', '15%', '25%'], ['በኤሌክትሪክ የሚንቀሳቀስ፣ ሞተሩ ባትሪውን ብቻ የሚሞላ', '25%', '35%'], ['ሃይብሪድ ወይም ፕለግ-ኢን ሃይብሪድ', '35%', '35%']] } },
      { h: 'የቀረጥ መጠን ማለት የማስመጣት ፈቃድ ማለት አይደለም', p: ['የቤንዚንና የናፍጣ መኪና ማስመጣት አሁንም አይፈቀድም። ደብዳቤው ለሃይብሪድ መኪና የቀረጥ መጠን ቢያስቀምጥም፣ መኪናዎ ይገባል ማለት አይደለም። ከመክፈልዎ በፊት ከጉምሩክ የጽሑፍ መልስ ያግኙ።'] },
      { h: 'SKD እና CKD፦ ተበትኖ የሚመጣ ለምን ያነሰ ይከፍላል?', p: ['CKD ማለት ዕቃው ሙሉ በሙሉ ተበትኖ ይመጣል ማለት ነው። SKD ማለት በከፊል ተገጣጥሞ ይመጣል ማለት ነው። ሁለቱም በኢትዮጵያ ውስጥ በሚገኝ ኢንዱስትሪ ለመገጣጠም ናቸው። የደብዳቤው ትልቁ መልእክት ይህ ነው፦ እዚህ ገጣጥሙ፣ ያነሰ ክፈሉ።'], table: { head: ['ዕቃ', 'CKD', 'SKD', 'የተገጣጠመ'], rows: [['ኤሌክትሪክ መኪና', 'ነፃ', '5%', '15%'], ['ባትሪውን የሚሞላ ሞተር ያለው', '5%', '15%', '25%'], ['ሃይብሪድ መኪና', '15%', '25%', '35%'], ['የልብስ ማጠቢያ ማሽን', '5%', '15%', '25%']] } },
      { h: 'ብረት፦ ቅርጹ ቀረጡን ይወስናል', p: ['ብዙ ስህተት የሚፈጠረው በብረት ላይ ነው። አንድ ዓይነት ብረት እንደ ቅርጹ 5% ወይም 35% ሊከፍል ይችላል።'], ul: ['በሙቀት የተዳመጠ ጥቅል፦ 5%። ተቆርጦ ላሜራ ከሆነ፦ 15%', 'በቅዝቃዜ የተዳመጠ ጥቅል፦ 15%። ተቆርጦ ላሜራ ከሆነ፦ 25%', 'ዩ፣ አይ፣ ኤች፣ ኤልና ቲ ቅርጽ፦ 25%', 'የብረት ሽቦ፦ 25%', 'በዚንክ፣ በቆርቆሮ ወይም በቀለም የተለበጠ ጠባብ ብረት፦ 35%', 'ቀጥ ያለ የአርማታ ብረት (ፌሮ) በዚህ ደብዳቤ ውስጥ የለም'] },
      { h: 'የፕላስቲክ ጥቅልና ማሸጊያ', p: ['እዚህ ላይ ህትመት ወሳኝ ነው። ለአገር ውስጥ ማሸጊያ ፋብሪካዎች የሚሆን ያልታተመ ጥቅል 5% ይከፍላል። የታተመው ግን በ35% ምድብ ውስጥ ነው።'], ul: ['ያልታተመ ጥቅል ፊልም፦ 5%', 'ትልቅ የታርፖሊን ጥቅል፦ 15%', 'የባነርና የስቲከር ጥቅል፦ 25%', 'ሌላ ሺት፣ ቴፕና የታተመ ፊልም፦ 35%', 'የመድኃኒት ጠርሙስ፦ ነፃ። ሌላ የፕላስቲክ ጠርሙስ፦ 35%'] },
      { h: 'ከቀረጥ ወደ ጠቅላላ ግብር', p: ['በፍጥነት ለመገመት ይህን ይጠቀሙ። ኤክሳይዝ ታክስ ለሌላቸው የተለመዱ ዕቃዎች ነው። ለመኪና ሊለያይ ይችላል።'], table: { head: ['የጉምሩክ ቀረጥ', 'ሁሉም ግብር ሲደመር'], rows: [['ነፃ', '21% ያህል'], ['5%', '27% ያህል'], ['15%', '39% ያህል'], ['25%', '61% ያህል'], ['35%', '74% ያህል']] } },
      { h: 'አሁን ምን ላድርግ?', ul: ['ዕቃዎን ከላይ ይፈልጉና ስምንት አሃዝ ያለውን HS ኮድ ይጻፉ።', 'ኮዱ ለእርስዎ ዕቃ ትክክል መሆኑን ከጉምሩክ አስተላላፊዎ ይጠይቁ።', 'ዕቃዎ በመንገድ ላይ ከሆነ የመሸጫ ዋጋዎን እንደገና ያስሉ።', 'አቅራቢዎ በጥቅል፣ ያለ ህትመት ወይም ተበትኖ መላክ ከቻለ ጠቅላላ ወጪውን ያወዳድሩ።', 'ዝቅተኛ ቀረጥ ለመክፈል በኢንቮይስ ላይ የዕቃውን ስም አይቀይሩ። ጉምሩክ ዕቃውን ያያል፤ የተሳሳተ መግለጫ ዕቃውን ሊያስቆም ይችላል።'] },
    ],
    faqTitle: 'ተደጋግመው የሚጠየቁ ጥያቄዎች',
    faqs: [
      { q: 'አዲሱ የጉምሩክ ታሪፍ መቼ ይጀምራል?', a: 'ታኅሣሥ 13 ቀን 2019 ዓ.ም. ከተፈረመ ከአሥር የሥራ ቀናት በኋላ ነው። ከዚያ ቀን በኋላ ጉምሩክ በሚቀበላቸው ዲክላራሲዮኖች ላይ ይሠራል።' },
      { q: 'ዕቃዬ በመንገድ ላይ ነው። የቱን እከፍላለሁ?', a: 'ጉምሩክ ዲክላራሲዮንዎን በሚቀበልበት ቀን ይወሰናል። ከመጀመሪያው ቀን በኋላ ከሆነ፣ ለአቅራቢው ቀደም ብለው ቢከፍሉም አዲሱን ቀረጥ ይከፍላሉ።' },
      { q: 'የኤሌክትሪክ መኪና ቀረጥ አሁን ስንት ነው?', a: 'አዲስና የተገጣጠመ ኤሌክትሪክ መኪና 15%፣ ያገለገለ ደግሞ 25% የጉምሩክ ቀረጥ ይከፍላል። ከቫትና ከሌሎች ግብሮች ጋር ለአዲስ መኪና ወደ 39% ይደርሳል።' },
      { q: 'የሃይብሪድ መኪና ቀረጥ ስንት ነው?', a: 'ተገጣጥሞ የሚመጣ አዲስም ሆነ ያገለገለ ሃይብሪድ 35% ይከፍላል። ከማዘዝዎ በፊት መኪናው መግባት እንደሚችል ከጉምሩክ ያረጋግጡ።' },
      { q: 'ሶላር ፓነል አሁንም ከቀረጥ ነፃ ነው?', a: 'አይደለም። በአዲሱ ደብዳቤ ሶላር ፓነል 5% የጉምሩክ ቀረጥ ይከፍላል። ለሶላር የተሠሩ ኢንቨርተርና ባትሪም 5% ናቸው። ሁሉም ግብር ሲደመር ወደ 27% ይሆናል።' },
      { q: 'የስልክ፣ የልብስ፣ የሴራሚክ ወይም የፈርኒቸር ቀረጥ ተቀይሯል?', a: 'በዚህ ደብዳቤ አልተቀየረም። ስልክና ላፕቶፕ 15%፣ ሴራሚክ፣ ፈርኒቸርና አብዛኛው ልብስ 35% ሆነው ይቀጥላሉ።' },
      { q: 'ቫት ወይም ሱር ታክስ ተቀይሯል?', a: 'አልተቀየረም። በደብዳቤው ያሉት መጠኖች የጉምሩክ ቀረጥ ናቸው። ቫት የሚሰላው ከቀረጥ በኋላ ስለሆነ፣ ቀረጡ ሲጨምር ቫቱም ይጨምራል።' },
      { q: 'ዕቃዬ በደብዳቤው ውስጥ የለም። ስንት እከፍላለሁ?', a: 'ደብዳቤው አይቀይረውም። በነባሩ የታሪፍ መጽሐፍ ያለው መጠን ይቀጥላል።' },
      { q: 'የኢንቨስትመንት ፈቃድ አለኝ። ለማሽን 5% እከፍላለሁ?', a: 'ኢንቨስተሮች ለካፒታል ዕቃዎች የተለየ የቀረጥ ነፃ መብት ሊኖራቸው ይችላል። ደብዳቤው አንዳንድ ዕቃዎችን “Classified List” ከሚለው ዝርዝር ወደ መደበኛው ዝርዝር አዛውሯል። ዕቃው ከመጫኑ በፊት የኢትዮጵያ ኢንቨስትመንት ኮሚሽንን ወይም የጉምሩክ አስተላላፊዎን ይጠይቁ።' },
      { q: 'ሙሉውን ደብዳቤ የት ማየት እችላለሁ?', a: 'ከገንዘብ ሚኒስቴር ለገቢዎች ሚኒስቴርና ለጉምሩክ ኮሚሽን የተጻፈ ባለ 35 ገጽ ደብዳቤ ነው፤ ቁጥሩ J/26/19 ነው። በዚህ ገጽ ያለው የመፈለጊያ ሳጥን በውስጡ ያሉትን HS ኮዶች በሙሉ ይሸፍናል።' },
    ],
    askTitle: 'ስለ ዕቃዎ እርግጠኛ አይደሉም?', askText: 'ፎቶ ይላኩልን። ትክክለኛውን ኮድና በቻይና ጥሩ አቅራቢ እንዲያገኙ እንረዳዎታለን።', wa: 'በዋትስአፕ ይጠይቁን', waMessage: 'ሰላም Beyliana፣ ስለ አዲሱ የጉምሩክ ታሪፍ አንብቤያለሁ። የእኔ ዕቃ፦ ',
    wechatTitle: 'በዊቻት ስካን ያድርጉ', wechatText: 'በስልክ ላይ ከሆኑ፦ ይህን ኮድ ያስቀምጡ፣ ዊቻትን ይክፈቱ፣ Scan የሚለውን ይንኩና ከፎቶዎችዎ ይምረጡት።', calc: 'ጠቅላላ ወጪዎን በብር ያስሉ', sources: 'ምንጮች',
  },
  zh: {
    title: '埃塞俄比亚新关税：2027 年 1 月起进口商要交多少？',
    meta: '搜索您的产品，查看 2027 年 1 月起埃塞俄比亚的新关税：机械、太阳能、电动汽车和混合动力车、钢材、塑料和洗衣机。',
    subtitle: '搜索产品，查看新税率。财政部信函中的全部 614 个 HS 编码，用简单的语言说明。',
    byline: 'Beyliana 团队。更新于 2026 年 12 月 28 日。',
    searchTitle: '我的产品要交多少税？',
    pdfTitle: '下载简短版', pdfText: '共两页，免费，方便在微信、Telegram 和 WhatsApp 上分享。',
    blocks: [
      { h: '简短回答', p: ['2026 年 12 月 22 日（埃塞俄比亚历 2019 年 Tahsas 月 13 日），财政部签署了新的关税税率，2027 年 1 月初开始实施。目的是支持在埃塞俄比亚境内生产和组装的企业。用于本地生产的机械和材料税率低，制成品税率较高。'],
        table: { head: ['产品', '新关税'], rows: [['许多工厂和建筑机械', '5%'], ['太阳能板、太阳能逆变器和太阳能电池', '5%'], ['电动汽车，全新', '15%'], ['电动汽车，二手', '25%'], ['混合动力车，全新或二手', '35%'], ['洗衣机', '25%'], ['热轧钢卷', '5%'], ['未印刷的塑料薄膜卷', '5%'], ['电脑显示器、键盘和硬盘', '5%']] } },
      { h: '新税率何时开始？', p: ['信函签署后十个工作日。按我们的计算约为 2027 年 1 月 6 日。确切日期请向报关行确认。', '关键是海关接受申报的日期，而不是您向供应商付款或船离开中国的日期。如果货物现在在海上，请按新税率规划。'] },
      { h: '以比尔计算的实例', p: [`关税只是一部分。最后一列包括增值税、预扣税，以及社会福利税或附加税。汇率：1 美元兑 ${USD_TO_ETB} 比尔。“价值”指货物加运费和保险。`],
        table: { head: ['产品', '价值', '关税', '全部税费（比尔）'], rows: [['一台挖掘机', digger.cif, '5%', digger.birr], ['100 块太阳能板', panels.cif, '5%', panels.birr], ['一辆全新电动汽车', car.cif, '15%', car.birr], ['一批洗衣机', washer.cif, '25%', washer.birr]] } },
      { h: '到底改变了什么？', p: ['信函只列出新税率，没有列出旧税率。因此对“全部上涨”或“全部下降”的说法要谨慎。以下是我们能够比较的部分：'], ul: ['电动汽车：新车没有变化。整车 15%、SKD 套件 5%、CKD 套件免税，此前已经实行。', '太阳能板、挖掘机、装载机和推土机：我们 12 月初查看的公开税率表显示为 0%，新税率为 5%。', '食糖：此前的消费税豁免已经结束。', '仅用于把燃油车改装为液化气 (LPG) 的货物：经工业部批准，免关税和一切税费。'] },
      { h: '汽车：我的车适用哪个税率？', p: ['看车辆靠什么驱动、怎样充电，这决定税率。'], table: { head: ['车辆类型', '全新整车', '二手'], rows: [['只有电池，没有发动机。例如比亚迪海鸥、元 PLUS (Atto 3)', '15%', '25%'], ['电机驱动，小发动机只给电池充电（增程式）', '25%', '35%'], ['混合动力或插电混动：发动机和电机都能驱动', '35%', '35%']] } },
      { h: '有税率不等于允许进口', p: ['汽油车和柴油车仍不允许进口。信函列出了混合动力车的税率，但这不代表您的混动车一定能进口。付款前请取得海关的书面答复。'] },
      { h: 'SKD 和 CKD：为什么套件交得少', p: ['CKD 指产品完全拆散运来，SKD 指部分组装好运来，两者都由埃塞俄比亚本地企业组装。这是信函最重要的信息：在这里组装，少交税。'], table: { head: ['产品', 'CKD', 'SKD', '成品'], rows: [['电动汽车', '免税', '5%', '15%'], ['增程式电动车', '5%', '15%', '25%'], ['混合动力车', '15%', '25%', '35%'], ['洗衣机', '5%', '15%', '25%']] } },
      { h: '钢材：形状决定税率', p: ['钢材最容易出错。同样的金属，税率可能是 5%，也可能是 35%。'], ul: ['热轧卷：5%。同样的钢切成板：15%', '冷轧卷：15%。切成板：25%', 'U、I、H、L 和 T 型钢：25%', '钢丝：25%', '镀锌、镀锡或涂漆的窄扁钢：35%', '直条螺纹钢不在此信中'] },
      { h: '塑料卷材和包装', p: ['这里印刷与否很重要。供本地包装厂使用的未印刷薄膜卷为 5%，已印刷的属于 35% 一类。'], ul: ['未印刷薄膜卷：5%', '大型篷布卷：15%', '喷绘布和不干胶卷：25%', '其他片材、胶带和已印刷薄膜：35%', '药瓶：免税。其他塑料瓶：35%'] },
      { h: '从关税到税费合计', p: ['用此表快速估算，适用于没有消费税的一般货物。汽车可能不同。'], table: { head: ['关税', '全部税费合计'], rows: [['免税', '约 21%'], ['5%', '约 27%'], ['15%', '约 39%'], ['25%', '约 61%'], ['35%', '约 74%']] } },
      { h: '现在该做什么', ul: ['在上方搜索产品，记下八位 HS 编码。', '请报关行确认该编码是否适合您的货物。', '如果货物在途，请重新计算售价。', '如果供应商可以按卷状、未印刷或散件发货，请比较总成本。', '不要为了低税率而更改发票上的品名。海关会查验货物，错误的描述可能导致货物被扣。'] },
    ],
    faqTitle: '常见问题',
    faqs: [
      { q: '埃塞俄比亚新关税何时开始？', a: '2026 年 12 月 22 日之后十个工作日，即 2027 年 1 月初。适用于该日之后海关接受的申报。' },
      { q: '我的货已经在路上，按旧税率还是新税率？', a: '取决于海关接受申报的日期。如果在实施日之后，即使您早已付款给供应商，也适用新税率。' },
      { q: '现在电动汽车的关税是多少？', a: '全新整车关税为 15%，二手车为 25%。加上增值税和其他税费，全新电动汽车约为含运费价值的 39%。' },
      { q: '混合动力车的关税是多少？', a: '全新和二手的混合动力整车均为 35%。订购前请向海关确认车辆可以进口。' },
      { q: '太阳能板在埃塞俄比亚还免关税吗？', a: '不再免税。新信函中太阳能板关税为 5%，太阳能系统专用逆变器和电池也是 5%。加上其他税费合计约 27%。' },
      { q: '手机、服装、瓷砖或家具的税有变化吗？', a: '此信没有改变。手机和笔记本电脑仍为 15%，瓷砖、家具和多数服装仍为 35%。' },
      { q: '信函改变了增值税或附加税吗？', a: '没有。信中的税率是关税。增值税、预扣税、附加税和社会福利税按各自规定执行。由于增值税在关税之后计算，关税越高，增值税也越高。' },
      { q: '我的产品不在信中，该交多少？', a: '那么此信没有改变它，继续适用现行税则中的税率。' },
      { q: '我有投资许可，机械还要交 5% 吗？', a: '投资者对资本货物可能另有免税权利。信函还把部分产品从特别的 Classified List 移到普通清单。发货前请咨询埃塞俄比亚投资委员会或报关行。' },
      { q: '在哪里可以看到完整信函？', a: '这是财政部致税务部和海关委员会的 35 页信函，编号 J/26/19。本页的搜索框涵盖其中全部 HS 编码。' },
    ],
    askTitle: '不确定您的产品？', askText: '发一张照片，我们帮您找到正确的编码，以及中国的好供应商。', wa: '通过 WhatsApp 咨询', waMessage: '您好 Beyliana，我看了新关税的文章。我的产品是：',
    wechatTitle: '微信扫一扫', wechatText: '手机用户：保存此二维码，打开微信，点“扫一扫”，从相册中选择。', calc: '用比尔计算总成本', sources: '资料来源',
  },
};

export const tariffSources = [
  { label: 'Ministry of Finance of Ethiopia, letter J/26/19 of 13/04/2019 E.C. (22 December 2026), 35 pages' },
  { label: 'Ethiopian Business Review: Finance Ministry redraws customs tariffs', url: 'https://ethiopianbusinessreview.net/finance-ministry-redraws-customs-tariffs-to-favour-local-assembly-and-manufacturing/' },
  { label: 'Capital: MoF rolls out tiered customs duties', url: 'https://capitalethiopia.com/2026/12/26/mof-rolls-out-tiered-customs-duties-to-shield-domestic-industry-grants-duty-free-lpg-exemptions/' },
  { label: 'guzoTrade: Ethiopian tariff directory (earlier rates)', url: 'https://guzotrade.com/tariff/' },
];
