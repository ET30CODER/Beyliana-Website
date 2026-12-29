import type { Section } from '@/lib/posts';

/* Facts checked December 2026: tariff letter J/26/19 and the car list in data/specificProducts.json.
   The costs come from our own calculator (components/CostCalculator.tsx). Update both when prices or the birr rate change. */
export const evArticle = {
  slug: 'ethiopia-ev-import-boom-2026',
  title: 'Cost to Import an Electric Car From China to Ethiopia (2026)',
  seoTitle: 'Import Electric Car From China to Ethiopia: Cost (2026)',
  excerpt: 'The full cost in birr for 10 cars, from BYD Seagull to Zeekr: price in China, transport, import tax and total. With the steps and what to check.',
  date: 'December 28, 2026', updated: 'December 30, 2026',
  readTime: '6 min read',
  sources: [
    { label: 'EV24.africa: import an electric car to Ethiopia, rules and costs, 2026', url: 'https://www.ev24.africa/import-electric-car-ethiopia-ev-import-rules-taxes-costs/' },
    { label: 'E-Auto From China: shipping cost for one car to Ethiopia', url: 'https://eautofromchina.com/import-chinese-electric-cars-to-ethiopia-2025/' },
    { label: 'US Trade Administration: Ethiopia import taxes', url: 'https://trade.gov/country-commercial-guides/ethiopia-selling-factors-and-techniques-0' },
  ],
  sections: [
      { heading: 'How much does it cost to import an electric car from China to Ethiopia?', paragraphs: ['A small new electric car costs about 2.7 million birr by the time it reaches Addis Ababa. A family SUV such as the BYD Atto 3 costs about 4.8 million birr. This includes the car in China, transport and import tax.', 'For a new car, the tax is about 39% of the price with transport. Petrol and diesel cars cannot be imported. The import stopped in January 2024.'], image: { src: '/images/byd-atto3-hero-800.webp', alt: 'BYD Atto 3 (Yuan Plus) electric SUV' },
        links: [{ href: '/tools', text: 'Calculate the cost of your car' }] },
      { heading: 'Full cost of 10 popular electric cars', paragraphs: ['These are estimates for one new car, with prices from December 2026 and 164.69 birr for one dollar. They do not include bank charges, registration, the plate, a home charger or an agent fee.'],
        table: { head: ['Car', 'Total in birr', 'Price in China', 'Transport', 'Import tax'], rows: [['BYD Seagull', '2,690,000', '$9,800', '$2,150', '$4,390'], ['Geely EX2', '2,740,000', '$9,700', '$2,510', '$4,450'], ['BYD Yuan Up', '3,210,000', '$11,500', '$2,790', '$5,230'], ['Toyota bZ3X', '3,860,000', '$14,100', '$3,050', '$6,310'], ['BYD Dolphin', '3,930,000', '$14,900', '$2,490', '$6,460'], ['BYD Atto 3 (Yuan Plus)', '4,840,000', '$18,500', '$2,930', '$7,980'], ['Volkswagen ID.4', '5,420,000', '$20,900', '$3,050', '$8,940'], ['Toyota bZ4X', '6,790,000', '$26,800', '$3,160', '$11,260'], ['BYD Tang', '7,160,000', '$28,000', '$3,610', '$11,850'], ['Zeekr 001', '9,940,000', '$40,300', '$3,460', '$16,570']] } },
      { heading: 'What each part costs: BYD Atto 3 example', paragraphs: ['Transport is the part that changes most. Published prices for the sea trip alone run from about $1,000 to $5,000 for one car, depending on the ship, the size of the car and how many cars travel together. Always ask for a price with an end date.'],
        table: { head: ['Part of the cost', 'About'], rows: [['Car in China', '$18,500'], ['Sea transport and insurance to Djibouti', '$2,120'], ['Djibouti to Addis Ababa and clearing', '$810'], ['Customs duty, 15%', '$3,090'], ['Social welfare levy, 3%', '$620'], ['VAT, 15%', '$3,650'], ['Withholding tax, 3%', '$620'], ['Total', '$29,410']] } },
      { heading: 'Import tax for each type of car', bullets: ['New electric car, fully built: 15% customs duty, about 39% with all taxes', 'Used electric car: 25% customs duty', 'Hybrid or plug-in hybrid, fully built: 35% customs duty. Get written confirmation from customs that it can be imported before you order', 'There is no excise tax and no surtax on a new electric car'] },
      { heading: 'Is it cheaper to import or to buy in Addis Ababa?', paragraphs: ['These are asking prices seen in Addis Ababa in December 2026, next to our import estimate. A dealer price also covers registration, local costs, profit and a car you can drive today. So the real difference is smaller than it looks.'], image: { src: '/images/byd-seagull-800.webp', alt: 'BYD Seagull small electric car' },
        table: { head: ['Car', 'Asking price in Addis Ababa', 'Import estimate'], rows: [['BYD Seagull', '4.75 million birr', '2.69 million birr'], ['BYD Yuan Up', '5.3 million birr', '3.21 million birr'], ['BYD Atto 3', '6.4 million birr', '4.84 million birr']] } },
      { heading: 'How to import the car, step by step', bullets: ['Choose the exact model, year and version, and get the price in writing', 'Check the car, the battery and the papers in China', 'Get a proforma invoice and have your bank approve the order before the car is shipped', 'Ship the car to Djibouti, in a container or on a car ship', 'Bring it to Ethiopia by truck or train, and pay the tax at customs', 'Register the car and get the plate'],
        links: [{ href: '/blog/forex-lc-challenges-ethiopian-importers', text: 'How to pay from Ethiopia' }] },
      { heading: 'How long does it take?', paragraphs: ['Plan about 35 to 60 days on the way for a full container to Addis Ababa. Add the time to find the car, get bank approval, clear customs and register it. For a first car, plan in months rather than weeks.'] },
      { heading: 'What to check before you pay', bullets: ['The VIN on the car matches the papers', 'Battery condition and a charging test', 'Mileage, paint and body', 'The software language', 'The charging port. Many cars built for China use GB/T', 'What the battery warranty covers outside China'] },
      { heading: 'Charging at home', paragraphs: ['Most owners charge at home or at work overnight. Before the car arrives, ask an electrician to check that your power line is strong enough, and get a charger that fits the port of the car. Ethiopia uses 220 V, 50 Hz.'] },
      { heading: 'Can I import only one car?', paragraphs: ['Yes. The cost per car is usually lower when several cars travel together. Send us the model, year and colour you want, and we will check the real price in China.'],
        links: [{ href: '/quote', text: 'Ask for the price of a car' }, { href: '/sourcing/electric-vehicles', text: 'See all the cars' }] },
  ] as Section[],
};
