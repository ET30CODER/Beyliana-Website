import { evArticle } from '@/lib/evArticle';
import { importBusiness, shippingCost, topImports } from '@/lib/searchGuides';

export type Section = { heading: string; paragraphs?: string[]; bullets?: string[]; image?: { src: string; alt: string }; table?: { head: string[]; rows: string[][] }; links?: { href: string; text: string }[] };

export type Post = {
  slug: string;
  category: string;
  tag: 'Logistics' | 'Customs' | 'EVs' | 'Sourcing' | 'Finance';
  categoryColor: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  updated?: string; // shown instead of the date after a real rewrite
  seoTitle?: string; // shorter title for search results, English only
  readTime: string;
  icon: string;
  featured?: boolean;
  pdf?: boolean; // a free PDF of the guide is in public/downloads, made by scripts/guide-pdf.py
  ownPage?: boolean; // has its own file in app/blog, so the shared template skips it
  sections?: Section[];
  sources?: { label: string; url: string }[];
};

const published = 'December 22, 2026';
const author = 'Beyliana Team';

/* Google cuts titles after about 60 characters, so long ones have a short version here. */
const shortTitles: Record<string, string> = {
  'shipping-cost-china-to-ethiopia': 'Shipping Cost From China to Ethiopia: Sea and Air Prices',
  'import-business-ethiopia': 'How to Start an Import Business in Ethiopia: Step by Step',
  'what-ethiopia-imports-from-china': 'Top 10 Products Ethiopia Imports From China, With Tax',
  'how-to-import-from-china-to-ethiopia': 'How to Import From China to Ethiopia: 9 Steps + Free PDF',
  'buy-from-1688-alibaba-ethiopia': 'How to Buy From 1688 and Alibaba in Ethiopia',
  'apartment-developers-import-finishing-materials': 'Import Finishing Materials From China for Apartments',
  'forex-lc-challenges-ethiopian-importers': 'How to Pay Chinese Suppliers From Ethiopia: LC and Forex',
};

const list: Post[] = [
  {
    slug: shippingCost.slug, category: 'Import Guide', tag: 'Logistics', categoryColor: 'bg-blue-100 text-blue-800', ...shippingCost.en,
    author, date: 'December 28, 2026', icon: '🚢', sources: shippingCost.sources,
  },
  {
    slug: importBusiness.slug, category: 'Import Guide', tag: 'Sourcing', categoryColor: 'bg-blue-100 text-blue-800', ...importBusiness.en,
    author, date: 'December 28, 2026', icon: '🏪', sources: importBusiness.sources,
  },
  {
    slug: topImports.slug, category: 'Import Guide', tag: 'Sourcing', categoryColor: 'bg-blue-100 text-blue-800', ...topImports.en,
    author, date: 'December 28, 2026', icon: '📊', sources: topImports.sources,
  },
  {
    slug: 'ethiopia-new-customs-tariff-2027', category: 'Customs & Tax', tag: 'Customs', categoryColor: 'bg-amber-100 text-amber-800',
    title: 'New Customs Tariff in Ethiopia: What Importers Pay From January 2027',
    excerpt: 'Search your product and see the new customs duty. Machines, solar, electric and hybrid cars, steel, plastic and washing machines, with a free PDF.',
    author, date: 'December 27, 2026', readTime: '4 min read', icon: '📋', ownPage: true,
  },
  {
    slug: 'how-to-verify-chinese-supplier', category: 'Sourcing', tag: 'Sourcing', categoryColor: 'bg-purple-100 text-purple-800',
    title: 'How to Check a Chinese Supplier Before You Order',
    excerpt: 'Read a Chinese business licence, look the company up in the official register, tell a factory from a trader, and check the product itself.',
    author, date: published, readTime: '5 min read', icon: '🔎',
    sections: [
      { heading: 'Start with the Chinese company name', paragraphs: ['A supplier’s English name is usually only for marketing. The legal name is in Chinese, and it is the name on the business licence, contract and company bank account. Ask for a clear copy of the business licence (营业执照).'] },
      { heading: 'Look up the 18-character code', paragraphs: ['Every registered company in mainland China has a unified social credit code (统一社会信用代码). Search the code or the Chinese name in the National Enterprise Credit Information Publicity System at gsxt.gov.cn. The site is in Chinese and can be slow or hard to open from abroad, so a contact in China is useful.'] },
      { heading: 'What to compare', bullets: ['Company name: the same on the licence, invoice, contract and bank account', 'Status: 存续 or 在营 means the company is active', 'Start date: does it match what the supplier told you?', 'Business scope: does it include making or selling your product?', 'Registered address: is it near the factory they describe?'] },
      { heading: 'Factory or trading company?', paragraphs: ['Look for 生产 (production) or 制造 (manufacturing) in the business scope. 贸易 (trade) or 批发 (wholesale) points to a trader. The scope is a clue, not proof, so ask for a live video from the production line.', 'A trading company is not a bad choice. It can be better for small and mixed orders. You just need to know who you are dealing with, because it affects price, minimum order and who fixes a problem.'] },
      { heading: 'Questions that show real knowledge', bullets: ['What is your minimum quantity, and why?', 'Which parts do you make yourself and which do you buy?', 'How many days does production take after the deposit?', 'What do customers most often complain about with this product?', 'Can I see an order you are making this week?'] },
      { heading: 'Check the product, not only the company', paragraphs: ['A real company can still send poor goods. Order a sample, agree the specification in writing, keep one approved sample, and inspect the order before it is loaded.'] },
      { heading: 'How we do it', paragraphs: ['Our team in Yiwu reads the licence and register in Chinese, calls the supplier, and visits when the order needs it. You receive photos, videos and a simple summary before you decide.'] },
    ],
    sources: [
      { label: 'China: National Enterprise Credit Information Publicity System', url: 'https://www.gsxt.gov.cn/' },
      { label: 'China Justice Observer: reading a Chinese business licence', url: 'https://www.chinajusticeobserver.com/a/how-to-check-chinese-company-registration-certificate' },
    ],
  },
  {
    slug: 'exw-fob-cif-ddp-explained', category: 'Import Guide', tag: 'Logistics', categoryColor: 'bg-blue-100 text-blue-800',
    title: 'EXW, FOB, CIF and DDP Explained for Ethiopian Importers',
    excerpt: 'The same product can have four different prices. Learn what each trade term includes, so you can compare supplier quotes fairly.',
    author, date: published, readTime: '4 min read', icon: '📦',
    sections: [
      { heading: 'Why the term matters', paragraphs: ['A quote of $10,000 EXW and a quote of $10,000 CIF are very different. The three letters, called Incoterms, say which costs the seller pays and when the risk passes to you. Always write the term together with a place, such as FOB Ningbo.'] },
      { heading: 'EXW: from the factory door', paragraphs: ['You pay for everything after the goods are ready at the factory, including transport inside China and export clearance. The price looks low, but you need someone in China to handle the rest.'] },
      { heading: 'FOB: loaded on the ship in China', paragraphs: ['The seller brings the goods to the port, clears them for export and loads them. You arrange the sea freight and insurance. FOB is a good base for comparing factories because every quote stops at the same point. For containers, FCA is the more exact term, although many suppliers still write FOB.'] },
      { heading: 'CFR and CIF: freight to the port included', paragraphs: ['With CFR, the seller also pays the freight to the named port. With CIF, the seller adds insurance. The risk still passes to you when the goods are loaded in China, not when they arrive in Djibouti.'] },
      { heading: 'DAP and DDP: delivered', paragraphs: ['With DAP, the seller delivers to the named place and you handle import clearance and tax. With DDP, the seller also takes on import clearance and tax. For Ethiopia, ask exactly who will be the importer on the customs papers and which bank documents will be used.'] },
      { heading: 'Which one should you use for Ethiopia?', paragraphs: ['Many buyers ask for FOB to compare suppliers, then arrange freight separately. The bank process asks for an insurance certificate from a local insurer, so check with your bank before you pay a Chinese supplier for insurance in a CIF price.'] },
      { heading: 'It also affects tax', paragraphs: ['Ethiopian customs works from the CIF value. If you buy EXW or FOB, freight and insurance are added before duty is calculated. A low EXW price does not mean lower tax.'] },
      { heading: 'Ask every supplier the same thing', bullets: ['The Incoterm and the exact place', 'Price per piece and total', 'Packaging included or extra', 'Carton size, weight and total CBM', 'How long the price is valid'] },
    ],
    sources: [
      { label: 'International Chamber of Commerce: Incoterms rules', url: 'https://iccwbo.org/business-solutions/incoterms-rules/' },
      { label: 'National Bank of Ethiopia: Foreign Exchange Directive FXD/01/2024', url: 'https://nbe.gov.et/wp-content/uploads/2024/07/FXD012024-FOREIGN-EXCHANGE-1-1.pdf' },
    ],
  },
  {
    slug: 'ethiopia-import-permits-certificates', category: 'Customs & Tax', tag: 'Customs', categoryColor: 'bg-amber-100 text-amber-800',
    title: 'Which Products Need a Permit or Certificate in Ethiopia?',
    excerpt: 'Food, cosmetics, phones, solar products, cables and more: which office is responsible and what to arrange before the goods leave China.',
    author, date: published, readTime: '4 min read', icon: '📄',
    sections: [
      { heading: 'Ask before you order', paragraphs: ['Many everyday products need only the normal import documents. Others need a permit, product registration or a certificate made before shipping. It is much easier to arrange these while the goods are still at the factory.'] },
      { heading: 'Certificate of Conformity', paragraphs: ['Ethiopia runs a pre-export verification programme (PVoC) for products covered by compulsory Ethiopian standards. The goods are checked or tested in the country of export, and the certificate travels with the shipping documents. In December 2025, the trade ministry named 13 product groups for this process.'], bullets: ['Solar panels, inverters, batteries and charge controllers', 'Fridges and washing machines', 'Electric motors, generators and circuit breakers', 'Certain construction materials and electrical goods', 'Certain food, fertiliser and chemical products'] },
      { heading: 'Food, medicine and cosmetics', paragraphs: ['The Ethiopian Food and Drug Authority (EFDA) handles medicines, medical devices, many processed foods and cosmetics. Product registration can take time, so start before you agree a shipping date.'] },
      { heading: 'Phones, radios and network equipment', paragraphs: ['The Ethiopian Communications Authority handles type approval for communication equipment such as routers and wireless devices. Some network, surveillance and security equipment also needs clearance from INSA.'] },
      { heading: 'Plants, seeds and farm chemicals', paragraphs: ['Agricultural authorities handle permits for plants, seeds, pesticides, fertilisers and animal products.'] },
      { heading: 'Products you should not plan to import', bullets: ['Petrol and diesel cars', 'Used clothing', 'Arms and ammunition', 'Copies of branded goods'] },
      { heading: 'What to ask your supplier', bullets: ['Do you have test reports for this exact model?', 'Has it been certified for Ethiopia before?', 'Which inspection company can visit your factory?', 'Can the model number be printed on the product, box and invoice?'] },
    ],
    sources: [
      { label: 'TÜV Rheinland: Ethiopia Certificate of Conformity', url: 'https://www.tuv.com/landingpage/en/government-inspections-international-trade/navigation/pvoc/exporting-to-africa/ethiopia-certificate-of-conformity-coc/' },
      { label: 'Birr Metrics: 13 import categories for pre-export certification', url: 'https://birrmetrics.com/trade-ministry-mandates-pre-export-certification-for-13-key-import-categories/' },
      { label: 'USDA: Ethiopia Exporter Guide 2026', url: 'https://www.fas.usda.gov/data/gain-report/2026/06/Exporter%20Guide%20Annual_Addis%20Ababa_Ethiopia_ET2026-0006.pdf' },
      { label: 'US Trade Administration: Ethiopia import requirements', url: 'https://www.trade.gov/country-commercial-guides/ethiopia-import-requirements-and-documentation' },
    ],
  },
  {
    slug: 'how-to-import-from-china-to-ethiopia', pdf: true, category: 'Import Guide', tag: 'Sourcing', categoryColor: 'bg-purple-100 text-purple-800',
    title: 'How to Import From China to Ethiopia: Step-by-Step Guide (2026)',
    excerpt: 'The full process in order: choosing a product, finding a supplier, bank approval, payment, inspection, transport, taxes and delivery.',
    author, date: published, updated: 'December 29, 2026', readTime: '6 min read', icon: '🧭', featured: true,
    sections: [
      { heading: 'The short answer', paragraphs: ['To import from China to Ethiopia for business, you need a trade licence that covers importing, a supplier with a proforma invoice, a purchase order approved by your bank, local insurance, and matching shipping documents. The goods usually arrive through Djibouti by sea or Bole Airport by air, and are released after customs duty and taxes are paid.', 'From China to Addis Ababa, plan 4 to 10 days by air cargo or 35 to 60 days for a full container by sea, after the goods are ready.'] },
      { heading: '1. Choose the product and work out the real cost', paragraphs: ['Start with demand in Ethiopia, not with a cheap price in China. Find out what similar products sell for in Merkato or in your city, then work backwards.', 'Add the product price, transport inside China, freight, insurance, duty, taxes, clearance and local delivery. This total is your landed cost. If the landed cost leaves no room for profit, change the product before you order.'] },
      { heading: '2. Write a clear specification', bullets: ['Size, weight, material and colour', 'Power, plug or connection type', 'Packaging and labels', 'Quantity per colour or size', 'Photos of what you want and what you do not want'] },
      { heading: '3. Find and check the supplier', paragraphs: ['You can search Alibaba, 1688, Global Sources, the Canton Fair or the Yiwu market. Ask for the business licence, find out whether the company makes the product or trades it, and order a sample.', 'A sourcing agent in China does this work for you: searching, negotiating in Mandarin, visiting the supplier and checking the goods.'] },
      { heading: '4. Get your purchase order approved by the bank', paragraphs: ['Do this before the goods are shipped. The National Bank of Ethiopia’s foreign exchange directive requires importers to get purchase order approval from an authorised bank before shipment.'], bullets: ['Valid trade licence', 'Purchase order and proforma invoice', 'Insurance certificate from a local insurer', 'Any permit your product needs'] },
      { heading: '5. Agree the payment method', paragraphs: ['A letter of credit pays the supplier when the documents match the agreed terms. Cash against documents releases the documents when you pay or accept. Since 25 May 2026, commercial banks can approve more of these transactions themselves for customers with foreign currency or retention accounts.'] },
      { heading: '6. Inspect before loading', image: { src: '/images/real/container-wooden-crates-960.webp', alt: 'Wooden crates tied down inside an open container' }, paragraphs: ['Check the quantity, size, colour, function and packaging while the goods are still in China. Compare them with the approved sample and take photos. It is much easier to fix a problem at the factory than in Addis Ababa.'] },
      { heading: '7. Choose sea or air', paragraphs: ['Sea transport suits heavy and large orders. The goods land in Djibouti and usually continue to Modjo Dry Port. If you cannot fill a container, you can share one. Air transport suits urgent, light or high-value goods.'] },
      { heading: '8. Pay duty and taxes', paragraphs: ['Customs duty is 0%, 5%, 15%, 25% or 35%, depending on the HS code. Most commercial goods also pay 15% VAT and 3% withholding tax, plus either a 10% surtax or a 3% social welfare levy. Some products pay excise tax too. Our calculator adds these in the right order.'] },
      { heading: '9. Clear customs and deliver', paragraphs: ['The commercial invoice, packing list, transport document and certificate of origin must show the same names, weights and quantities. Send copies to your clearing agent before the ship arrives.'] },
      { heading: 'How much does it cost?', paragraphs: ['Four things make the price: the goods, the transport, the import tax and local costs. These are usual numbers in December 2026.'],
        table: { head: ['Part of the cost', 'Usual amount'], rows: [['Air cargo, over 100 kg', '$4 to $10 per kg'], ['Shared container', '$220 to $370 per CBM'], ['20ft container to Addis Ababa', '$5,000 to $7,800'], ['Import tax on machines and solar panels', 'about 27%'], ['Import tax on phones and laptops', 'about 39%'], ['Import tax on tiles and furniture', 'about 74%']] },
        links: [{ href: '/blog/shipping-cost-china-to-ethiopia', text: 'All transport prices' }, { href: '/tools', text: 'Calculate your product in birr' }] },
      { heading: 'Can I import from China without a licence?', paragraphs: ['Goods for sale need an importer with a valid licence. Personal items, gifts and samples follow other rules and have limits. If you want to sell, get your own licence or work with a company that has one.'],
        links: [{ href: '/blog/import-business-ethiopia', text: 'How to start an import business' }] },
      { heading: 'How long does it take?', paragraphs: ['Allow time for production, inspection, booking, the sea journey, Djibouti, inland transport and clearance. For a first sea order, plan in months rather than weeks. These are the usual times on the way to Addis Ababa, once the goods are ready.'],
        table: { head: ['Way to send', 'Usual time'], rows: [['Air cargo', '4 to 10 days'], ['Full container by sea', '35 to 60 days'], ['Shared container by sea', '45 to 65 days']] } },
    ],
    sources: [
      { label: 'National Bank of Ethiopia: Foreign Exchange Directive FXD/01/2024', url: 'https://nbe.gov.et/wp-content/uploads/2024/07/FXD012024-FOREIGN-EXCHANGE-1-1.pdf' },
      { label: 'US Trade Administration: Ethiopia import taxes', url: 'https://trade.gov/country-commercial-guides/ethiopia-selling-factors-and-techniques-0' },
      { label: 'HKTDC Research: FXD/05/2026 trade finance rules', url: 'https://research.hktdc.com/en/article/MjM0NjA1MDIwOQ' },
    ],
  },
  {
    slug: 'china-sourcing-agent-ethiopia-guide', category: 'Sourcing', tag: 'Sourcing', categoryColor: 'bg-purple-100 text-purple-800',
    title: 'China Sourcing Agents in Ethiopia: Fees, Time and How to Choose', seoTitle: 'China Sourcing Agents in Ethiopia: Fees and How to Choose',
    excerpt: 'What a sourcing agent does, usual fees by order size, how long an order takes to reach Addis Ababa, and the questions to ask before you choose.',
    author, date: published, updated: 'December 29, 2026', readTime: '5 min read', icon: '🤝',
    sections: [
      { heading: 'The short answer', paragraphs: ['A China sourcing agent finds suppliers, negotiates the price, checks the goods and arranges delivery for you. Published fees are usually 5% to 10% of the order value, and less for large orders. For Ethiopia, choose an agent with people in China to check the goods and people in Ethiopia who know the bank and customs steps. Beyliana works this way, with an office in Yiwu and an office in Addis Ababa.'] },
      { heading: 'Four ways to buy from China', paragraphs: ['A sourcing agent is not the same as a cargo company. A cargo company moves goods that you already bought. A sourcing agent helps you buy the right goods first.'],
        table: { head: ['Way to buy', 'Who checks the goods', 'Good when'], rows: [['Sourcing agent', 'The agent, in China', 'You want someone to find, check and send the goods'], ['Cargo company', 'Usually nobody', 'You already have a supplier you trust'], ['Alibaba, on your own', 'You, from photos and samples', 'You order one product and know it well'], ['Travel to China', 'You, in person', 'The order is big enough to pay for the trip']] } },
      { heading: 'When an agent is worth it', bullets: ['You are buying from China for the first time', 'You need several products from different suppliers', 'You want to buy from 1688 or the Yiwu market', 'The order is too important to approve from photos', 'You do not have time to travel or follow production'] },
      { heading: 'When you may not need one', paragraphs: ['If you already have a factory you know well, repeat the same order and have someone to check it, you may only need transport and clearance. In that case, ask for those services alone.'],
        links: [{ href: '/shipping-request', text: 'I already have a supplier' }] },
      { heading: 'How much does a sourcing agent charge?', paragraphs: ['Most agents take a percentage of the order. Others ask for a fixed fee or put their profit inside the product price. These are fees published in 2026 by companies in the market. They are not our price list.', 'For example, 5% of a $20,000 order is $1,000. Ask if samples, inspection and storage are included, and ask to see the supplier’s own invoice.'],
        table: { head: ['Order value', 'Usual fee'], rows: [['About $2,000', '8% to 10%'], ['About $20,000', '4% to 6%'], ['More than $100,000', '3% to 4%']] },
        links: [{ href: '/quote', text: 'Ask for our price for your order' }] },
      { heading: 'How long does an order take?', paragraphs: ['First the goods must be found or made. Ready stock can leave quickly, and goods made to order wait for the factory. After that, this is the usual time on the way to Addis Ababa.'],
        table: { head: ['Way to send', 'Usual time'], rows: [['Samples by courier', '3 to 11 days'], ['Air cargo', '4 to 10 days'], ['Full container by sea', '35 to 60 days'], ['Shared container by sea', '45 to 65 days']] },
        links: [{ href: '/blog/shipping-cost-china-to-ethiopia', text: 'See transport prices' }] },
      { heading: 'Should the agent be in China or in Ethiopia?', paragraphs: ['You need both sides. Someone in China must stand in front of the goods before they are loaded. Someone in Ethiopia must understand your bank, the import permit, the Djibouti route and what sells in the local market. If a company has only one side, ask who does the other part.'] },
      { heading: 'Questions to ask before you choose', bullets: ['Do you have an office and people in China?', 'What is the registered name of the company?', 'Will I see the supplier’s price?', 'Who inspects the goods, and will I get photos?', 'What happens if the goods do not match the sample?', 'Can you explain the process in Amharic or English?'] },
      { heading: 'How Beyliana works', paragraphs: ['Beyliana is a sourcing company for Ethiopian businesses. Its registered name is Yiwu Beyliana Trading Company Limited.'], bullets: ['Offices: Futian District in Yiwu, and Kidus Complex, Kirkos, in Addis Ababa', 'Where we buy: Yiwu, Guangzhou, Foshan and Shenzhen', 'Products: electric cars, machines, building materials, furniture, electronics, clothes, raw materials and Yiwu market goods', 'Small orders: we can put goods from several sellers into one shipment', 'Before you decide, you see photos, samples and the price', 'Before loading, we count and check the goods and send you photos'],
        links: [{ href: '/quote', text: 'Request a product' }, { href: '/about-us', text: 'About Beyliana' }] },
    ],
    sources: [
      { label: 'Statrys: China sourcing agent cost by order size, 2026', url: 'https://statrys.com/blog/china-sourcing-agent-cost' },
      { label: 'Supplyia: service fee for a China sourcing agent, August 2026', url: 'https://www.supplyia.com/China-sourcing-agent/' },
    ],
  },
  {
    slug: 'buy-from-1688-alibaba-ethiopia', category: 'Sourcing', tag: 'Sourcing', categoryColor: 'bg-purple-100 text-purple-800',
    title: 'Buying From 1688 and Alibaba in Ethiopia: What Is the Difference?',
    excerpt: 'Alibaba is built for export buyers. 1688 is built for buyers inside China. See which one fits your order and how to use each from Ethiopia.',
    author, date: published, readTime: '4 min read', icon: '🛒',
    sections: [
      { heading: 'The main difference', paragraphs: ['Alibaba.com is made for international buyers. Suppliers write in English, quote in dollars and are used to export documents. 1688.com is made for buyers inside China. It is in Chinese, prices are in yuan, and sellers normally deliver to a Chinese address.'] },
      { heading: 'Choose Alibaba when', bullets: ['You need a larger order made to your specification', 'You want to deal with an export supplier directly', 'You need export documents from the seller', 'You are comparing factories for a long-term product'] },
      { heading: 'Choose 1688 when', bullets: ['You want ready stock in smaller quantities', 'You are buying many different items', 'You want to compare prices in the Chinese market', 'You have someone in China to order, receive and check the goods'] },
      { heading: 'Is 1688 always cheaper?', paragraphs: ['Not always. The listed price often leaves out export packaging, delivery inside China, checking, documents and international transport. Compare the full landed cost of both options for the same quality.'] },
      { heading: 'How to buy from 1688 when you are in Ethiopia', bullets: ['Send your agent the link or a photo', 'The agent asks about stock, real photos and price', 'A sample or small order is checked', 'The goods go to a warehouse in China and are counted', 'Orders from several sellers are packed together and sent to Ethiopia'] },
      { heading: 'Payment', paragraphs: ['For business imports, plan the payment with your Ethiopian bank before you order. Your purchase order needs approval before the goods are shipped, so agree early on who will issue the proforma invoice.'] },
    ],
  },
  {
    slug: evArticle.slug, category: 'Electric Vehicles', tag: 'EVs', categoryColor: 'bg-green-100 text-green-800',
    title: evArticle.title, seoTitle: evArticle.seoTitle, excerpt: evArticle.excerpt, author, date: evArticle.date, updated: evArticle.updated, sources: evArticle.sources, readTime: evArticle.readTime, icon: '⚡',
    sections: evArticle.sections,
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
        heading: 'Order the right way',
        bullets: [
          'Ask for the business licence and check that the bank account name matches the company.',
          'Keep a sample and photos of what you agreed.',
          'Pay a deposit, and pay the balance only after the goods are checked.',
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
    slug: 'ethiopian-customs-duty-reforms-2026',
    category: 'Customs & Tax',
    tag: 'Customs',
    categoryColor: 'bg-amber-100 text-amber-800',
    title: 'Import Tax in Ethiopia: Rates and Worked Examples (2026)',
    excerpt:
      'Customs duty, excise, surtax, social welfare levy, VAT and withholding tax explained, with current rates for common products from China.',
    author,
    date: published,
    readTime: '3 min read',
    icon: '📋',
    sections: [
      {
        heading: 'The taxes you may pay',
        bullets: [
          'Customs duty: 0%, 5%, 15%, 25% or 35% of the CIF value, depending on the HS code.',
          'Excise tax: only on listed products, such as some clothing and cosmetics.',
          'Surtax: 10%. It mainly applies to goods in the 25% and 35% duty bands.',
          'Social welfare levy: 3% of the CIF value, for goods that do not pay surtax.',
          'VAT: 15%, unless the product is exempt.',
          'Withholding tax: 3% of the CIF value. A business can normally credit it against income tax.',
        ],
      },
      {
        heading: 'Rates for common products',
        paragraphs: ['Checked in December 2026. The list includes the new rates that start in early January 2027. The last figure is the total of all taxes as a share of the CIF value, including withholding tax.'],
        bullets: [
          'Tiles, toilets, basins and rebar: 35% duty, 10% surtax. About 74% in total.',
          'Wooden and metal furniture: 35% duty, 10% surtax. About 74% in total.',
          'Cotton T-shirts: 35% duty, 5% excise, 10% surtax. About 82% in total.',
          'Vehicle spare parts and PVC pipes: 25% duty, 10% surtax. About 61% in total.',
          'Smartphones and laptops: 15% duty, 3% levy. About 39% in total.',
          'New electric cars: 15% duty, 3% levy. About 39% in total.',
          'Excavators, loaders, many factory machines and solar panels: 5% duty, 3% levy. About 27% in total.',
        ],
      },
      {
        heading: 'Example 1: furniture with a CIF value of $10,000',
        bullets: [
          'Customs duty: 35% of $10,000 = $3,500',
          'Surtax: 10% of $13,500 = $1,350',
          'VAT: 15% of $14,850 = $2,227.50',
          'Withholding tax: 3% of $10,000 = $300',
          'Total taxes: $7,377.50',
        ],
      },
      {
        heading: 'Example 2: an excavator with a CIF value of $10,000',
        bullets: [
          'Customs duty: 5% of $10,000 = $500',
          'Social welfare levy: 3% of $10,000 = $300',
          'VAT: 15% of $10,800 = $1,620',
          'Withholding tax: 3% of $10,000 = $300',
          'Total taxes: $2,720',
        ],
      },
      {
        heading: 'What CIF means',
        paragraphs: ['CIF is the cost of the goods plus insurance and freight. Tax is charged on this total, not on the factory price alone. Heavy or bulky goods therefore pay more tax because their freight is higher.'],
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
      { label: 'TaxDev and IFS: A survey of the Ethiopian tax system (2025-26)', url: 'https://ifs.org.uk/publications/survey-ethiopian-tax-system-2025-26' },
      { label: 'guzoTrade: Ethiopian tariff directory', url: 'https://guzotrade.com/tariff/' },
      { label: 'LandedCar: Ethiopia tax rules and sources', url: 'https://landedcar.com/landed/en/et' },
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
];

export const posts: Post[] = list.map((post) => ({ seoTitle: shortTitles[post.slug], ...post }));
