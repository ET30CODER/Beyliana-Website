import { evArticle } from '@/lib/evArticle';

export type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };

export type Post = {
  slug: string;
  category: string;
  tag: 'Logistics' | 'Customs' | 'EVs' | 'Sourcing' | 'Finance';
  categoryColor: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  icon: string;
  featured?: boolean;
  html?: string;
  sections?: Section[];
  sources?: { label: string; url: string }[];
};

const published = 'December 22, 2026';
const author = 'Beyliana Team';

export const posts: Post[] = [
  {
    slug: evArticle.slug,
    category: 'Electric Vehicles',
    tag: 'EVs',
    categoryColor: 'bg-green-100 text-green-800',
    title: evArticle.title,
    excerpt:
      "Ethiopia's ban on petrol and diesel car imports has pushed buyers toward Chinese electric vehicles. We look at the market, running costs and the models Ethiopian importers ask about.",
    author: evArticle.author,
    date: evArticle.date,
    readTime: evArticle.readTime,
    icon: '⚡',
    featured: true,
    html: evArticle.content,
  },
  {
    slug: 'djibouti-corridor-shipping-guide',
    category: 'Logistics',
    tag: 'Logistics',
    categoryColor: 'bg-blue-100 text-blue-800',
    title: 'Djibouti to Addis: How Your Container Reaches Ethiopia',
    excerpt:
      'Most sea cargo for Ethiopia lands in Djibouti and continues inland. Here is the route, the choice you must make before shipping, and how to avoid common delays.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '🚢',
    sections: [
      {
        heading: 'The route in five steps',
        bullets: [
          'The supplier packs the goods and moves them to a Chinese port such as Ningbo, Shanghai or Guangzhou.',
          'The ship carries the container to Djibouti.',
          'The cargo is discharged and prepared for transit to Ethiopia.',
          'It travels inland by truck or rail. Modjo Dry Port, about 75 km from Addis Ababa, is the main entry point.',
          'Customs clears the goods, and a truck takes them to your warehouse.',
        ],
      },
      {
        heading: 'Multimodal or unimodal?',
        paragraphs: [
          'With multimodal transport, one operator is responsible for the cargo from the origin port to an Ethiopian dry port under one transport document. You deal with fewer parties, but you have less control over the inland part.',
          'With unimodal transport, the sea journey ends in Djibouti. You or your agent then arrange port handling, transit and trucking. It can be flexible, but someone must be ready to act the moment the ship arrives.',
          'Agree on this before the goods are shipped. It affects the bill of lading, the letter of credit and who pays the charges in Djibouti.',
        ],
      },
      {
        heading: 'Get the bill of lading right',
        paragraphs: [
          'Ask for the wording "in transit to Ethiopia" and make sure the consignee is in Ethiopia. This tells the port that the cargo is only passing through. Check the draft before the original is issued, because corrections after sailing cost time and money.',
        ],
      },
      {
        heading: 'What usually causes delays',
        bullets: [
          'The invoice, packing list and bill of lading show different weights, quantities or names.',
          'The HS code is wrong or the product description is too vague.',
          'Bank documents arrive after the ship.',
          'A product permit was not arranged before shipping.',
          'Nobody has booked inland transport, so storage and container charges start to build up.',
        ],
      },
      {
        heading: 'Is it getting faster?',
        paragraphs: [
          'Modjo Dry Port has been expanded with World Bank support. In May 2026 the bank reported that some clearance times had dropped from 60 days to 15. Your own shipment still depends on complete documents, so plan extra time for a first import.',
        ],
      },
    ],
    sources: [
      { label: 'Container News: From Doraleh to Modjo', url: 'https://container-news.com/from-doraleh-to-modjo-how-a-container-reaches-addis-ababa/' },
      { label: 'US Trade Administration: Modjo Green Logistics City', url: 'https://www.trade.gov/market-intelligence/ethiopia-infrastructure-modjo-green-logistics-city-expansion' },
    ],
  },
  {
    slug: 'ethiopian-customs-duty-reforms-2026',
    category: 'Customs & Tax',
    tag: 'Customs',
    categoryColor: 'bg-amber-100 text-amber-800',
    title: 'Ethiopian Import Taxes Explained, With a Worked Example',
    excerpt:
      'Duty is only the first tax. See the main import taxes, the order they are charged in, and how a $10,000 shipment can cost far more by the time it is cleared.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '📋',
    sections: [
      {
        heading: 'The five main taxes',
        bullets: [
          'Customs duty: 0% to 35% of the CIF value, depending on the HS code.',
          'Excise tax: only on listed products.',
          'VAT: 15%, unless the product is exempt.',
          'Surtax: 10%, with exceptions such as some raw materials and investment goods.',
          'Withholding tax: 3% of the CIF value. It is an advance that can normally be credited against your business income tax.',
        ],
      },
      {
        heading: 'Why the order matters',
        paragraphs: [
          'CIF means the cost of the goods plus insurance and freight. Each tax up to surtax is charged on a total that includes the taxes before it. This is why a 30% duty rate does not mean you pay 30% in total.',
        ],
      },
      {
        heading: 'Example: goods with a CIF value of $10,000',
        paragraphs: ['This example uses a 30% duty rate and no excise tax.'],
        bullets: [
          'Customs duty: 30% of $10,000 = $3,000',
          'VAT: 15% of $13,000 = $1,950',
          'Surtax: 10% of $14,950 = $1,495',
          'Withholding tax: 3% of $10,000 = $300',
          'Total taxes: $6,745, so the cleared cost is $16,745 before local charges and delivery',
        ],
      },
      {
        heading: 'The social welfare levy',
        paragraphs: [
          'A 3% social welfare levy was also introduced on imports. Goods that pay surtax are reported to be exempt from it, so it matters most for goods that do not. Ask your customs broker whether it applies to your product.',
        ],
      },
      {
        heading: 'Before you pay the supplier',
        bullets: [
          'Confirm the full Ethiopian HS code, not only the first six digits your supplier gives you.',
          'Check the current rate with the Ethiopian Customs Commission or a licensed broker.',
          'Ask whether your product needs a permit or a conformity certificate.',
          'Declare the real value. Undervalued goods can be reassessed, delayed or penalised.',
        ],
      },
    ],
    sources: [
      { label: 'US Trade Administration: Ethiopia country guide', url: 'https://trade.gov/country-commercial-guides/ethiopia-selling-factors-and-techniques-0' },
      { label: 'LandedCar: Ethiopia tax rules and sources', url: 'https://landedcar.com/landed/en/et' },
    ],
  },
  {
    slug: 'yiwu-market-sourcing-guide-ethiopian-traders',
    category: 'Sourcing',
    tag: 'Sourcing',
    categoryColor: 'bg-purple-100 text-purple-800',
    title: 'Buying in Yiwu: A Practical Guide for Ethiopian Traders',
    excerpt:
      'Yiwu is a strong place to buy small goods in mixed quantities. Learn how to prepare, compare suppliers, check quality and combine several orders into one shipment.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '🏭',
    sections: [
      {
        heading: 'When Yiwu is the right choice',
        paragraphs: [
          'Yiwu is known for small commodities: household goods, accessories, toys, stationery, hardware, bags and seasonal items. It suits traders who want many product types in modest quantities.',
          'It is not the best place for everything. Foshan is known for furniture, tiles and building materials, Shenzhen for electronics, and Guangzhou for clothing. For one product in a large volume, going directly to a factory is often better.',
        ],
      },
      {
        heading: 'Prepare before you buy',
        bullets: [
          'Write a product list with photos, sizes, materials and target prices.',
          'Know your landed cost limit, not only the price in China.',
          'Check that each product can be imported and find its HS code.',
          'Decide how many cartons you can sell in one season.',
        ],
      },
      {
        heading: 'Questions to ask every supplier',
        bullets: [
          'Is this item in stock, or will you produce it? How many days?',
          'What is the minimum order per colour or design?',
          'How many pieces are in a carton, and what are its size and weight?',
          'Does the price include delivery to our warehouse in Yiwu?',
          'Can you provide the invoice and documents needed for export?',
        ],
      },
      {
        heading: 'Protect your money',
        bullets: [
          'Ask for the business licence and check that the bank account name matches the company.',
          'Keep a sample and photos of what you agreed.',
          'Pay a deposit, and pay the balance only after the goods are checked.',
          'Be careful if a supplier suddenly changes the bank account. Call a number you already know to confirm.',
        ],
      },
      {
        heading: 'Combine your orders',
        paragraphs: [
          'Goods from several shops can be collected in one warehouse, counted, checked and loaded together. This is called consolidation. It lets you share one container and one set of shipping costs, but every product must still be listed correctly on the invoice and packing list.',
        ],
      },
    ],
  },
  {
    slug: 'apartment-developers-import-finishing-materials',
    category: 'Construction',
    tag: 'Sourcing',
    categoryColor: 'bg-orange-100 text-orange-800',
    title: 'Importing Finishing Materials From China: A Guide for Apartment Developers',
    excerpt:
      'Tiles, doors, sanitary ware and fittings can be bought directly for a whole building. Here is how to plan quantities, protect quality and time the delivery to your site.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '🏗️',
    sections: [
      {
        heading: 'When direct import makes sense',
        paragraphs: [
          'Direct import works best when you need the same items for many units and the design is final. For a few apartments, or when choices are still changing, buying locally may be cheaper and safer. Compare the full landed cost with a local quote before you decide.',
        ],
      },
      {
        heading: 'Start with a proper schedule',
        bullets: [
          'Tiles: size, finish, thickness, slip resistance and total area, with extra for cutting and breakage.',
          'Doors: opening size, wall thickness, swing direction, frame type and hardware.',
          'Sanitary ware: drain position, water pressure and connection sizes.',
          'Lighting and electrical items: voltage, plug or connection type and required certificates.',
        ],
      },
      {
        heading: 'Plan the container',
        paragraphs: [
          'Tiles are heavy and usually reach the weight limit before the container is full. Doors, cabinets and bathroom items are bulky but lighter. Mixing them can use the container better, as long as heavy goods are loaded low and fragile items are well protected.',
        ],
      },
      {
        heading: 'Protect quality',
        bullets: [
          'Approve a physical sample, and keep one on site and one with the inspector.',
          'Order all tiles for one area from the same production batch to avoid colour differences.',
          'Inspect before loading: count, dimensions, finish and packaging.',
          'Buy spare parts and extra pieces with the first order. Matching them later is difficult.',
        ],
      },
      {
        heading: 'Work back from the site date',
        paragraphs: [
          'Add up production, inspection, sea freight, the Djibouti transit, customs clearance and delivery. Then add a safety margin. Order long-lead items first and prepare dry, secure storage before the container arrives.',
        ],
      },
    ],
  },
  {
    slug: 'forex-lc-challenges-ethiopian-importers',
    category: 'Finance',
    tag: 'Finance',
    categoryColor: 'bg-red-100 text-red-800',
    title: 'Paying Chinese Suppliers: Letters of Credit and Forex in Ethiopia',
    excerpt:
      'Import payments must go through a bank. We explain the common payment methods, what changed in May 2026, and how to prepare so your payment does not hold up the shipment.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '💱',
    sections: [
      {
        heading: 'What has changed',
        paragraphs: [
          'Ethiopia moved to a market-based exchange rate in July 2024. Banks set their own rates, so the rate on the day you pay may be different from the rate on the day you received your quote. Leave room for this in your budget.',
          'On 25 May 2026 a new National Bank directive, FXD/05/2026, took effect. Commercial banks can now approve letters of credit and cash against documents on acceptance for customers with foreign currency or retention accounts, without prior approval from the National Bank. Letter of credit fees must also be calculated in proportion to how long the credit runs.',
        ],
      },
      {
        heading: 'Three common payment methods',
        bullets: [
          'Letter of credit (LC): the bank pays the supplier when the documents match the agreed terms. It protects both sides but needs careful paperwork.',
          'Cash against documents (CAD): the documents that release the goods are handed over when you pay or accept. It is simpler, but the bank does not guarantee payment to the supplier.',
          'Advance payment: you pay before shipping. It carries the most risk for you, and bank rules and limits apply.',
        ],
      },
      {
        heading: 'What the bank will usually want',
        bullets: [
          'A valid trade licence and tax registration',
          'A proforma invoice with a clear product description, HS code, price terms and total value',
          'An insurance document, where required',
          'Any permit your product needs',
        ],
      },
      {
        heading: 'Avoid document problems',
        paragraphs: [
          'Banks check documents, not goods. A spelling difference, a wrong date or a missing certificate can stop payment. Ask your supplier to check the draft LC before it is issued, and compare every document with the LC before it goes to the bank.',
        ],
      },
      {
        heading: 'Use the legal route',
        paragraphs: [
          'Paying through unofficial channels may look faster, but it can leave you without the bank documents customs asks for, and it can break foreign exchange rules. Talk to your bank early and compare fees and rates at more than one bank.',
        ],
      },
    ],
    sources: [
      { label: 'Capital Ethiopia: NBE eases LC rules', url: 'https://capitalethiopia.com/2026/05/25/nbe-eases-lc-rules-caps-fees-in-fx-reform-push/' },
      { label: 'HKTDC Research: Central Bank eases trade finance rules', url: 'https://research.hktdc.com/en/article/MjM0NjA1MDIwOQ' },
    ],
  },
];
