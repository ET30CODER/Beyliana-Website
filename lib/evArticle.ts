import type { Section } from '@/lib/posts';

/* Facts checked December 2026: tariff letter J/26/19 and the car list in data/specificProducts.json. */
export const evArticle = {
  slug: 'ethiopia-ev-import-boom-2026',
  title: 'Importing an Electric Car From China to Ethiopia: Price, Tax and Models',
  excerpt: 'Petrol and diesel cars can no longer be imported. See the tax on an electric car, popular models with prices in China, and what to check before you pay.',
  date: 'December 28, 2026',
  readTime: '5 min read',
  sections: [
    { heading: 'The short answer', paragraphs: ['Imports of petrol and diesel cars stopped in January 2024. Battery-electric cars are allowed. A new, fully built electric car pays 15% customs duty. With the other taxes, the total is about 39% of the CIF value.'], image: { src: '/images/byd-atto3-hero-800.webp', alt: 'BYD Atto 3 (Yuan Plus) electric SUV' } },
    { heading: 'Duty for each type of car', bullets: ['New electric car, fully built: 15% duty', 'Used electric car: 25% duty', 'Hybrid or plug-in hybrid, fully built: 35% duty. Get written confirmation from customs that it can be imported before you order', 'A new electric car also pays 15% VAT, a 3% social welfare levy and 3% withholding tax. There is no excise tax and no surtax'] },
    { heading: 'Example: a new car with a CIF value of $25,000', paragraphs: ['All taxes together come to about $9,700. CIF means the price of the car plus transport and insurance. You can try other cars and prices in our calculator.'] },
    { heading: 'BYD Seagull: a small city car', paragraphs: ['From about $9,800 in China. A small hatchback for city driving and first-time buyers.'], image: { src: '/images/byd-seagull-800.webp', alt: 'BYD Seagull small electric car' } },
    { heading: 'BYD Yuan Up and Atto 3: family SUVs', paragraphs: ['The Yuan Up starts at about $11,500 in China and the Yuan Plus, sold as Atto 3 abroad, at about $18,500. Both are SUVs, which many families prefer for rough roads.'] },
    { heading: 'Zeekr 001: a premium car', paragraphs: ['From about $40,300 in China. A large, comfortable car for company and personal use.'], image: { src: '/images/zeekr-001-800.webp', alt: 'Zeekr 001 electric car from China' } },
    { heading: 'What to check before you pay', bullets: ['The VIN on the car matches the papers', 'Battery condition and a charging test', 'Mileage, paint and body', 'The software language', 'The charging port. Many cars built for China use GB/T', 'What the battery warranty covers outside China'] },
    { heading: 'Charging at home', paragraphs: ['Most owners charge at home or at work overnight. Before the car arrives, ask an electrician to check that your power line is strong enough, and get a charger that fits the port of the car. Ethiopia uses 220 V, 50 Hz.'] },
    { heading: 'Container or RoRo ship?', paragraphs: ['A car can travel inside a container or be driven onto a special car ship, called RoRo. A container protects the car better. RoRo can be simpler when many cars travel together. Ask for both prices to Djibouti before you decide.'] },
    { heading: 'Can I import only one car?', paragraphs: ['Yes. The cost per car is usually lower when several cars travel together. Send us the model, year and colour you want, and we will check the price in China.'] },
  ] as Section[],
};
