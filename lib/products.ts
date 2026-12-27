import type { IconName } from '@/components/Icon';

export type Product = {
  slug: string; icon: IconName; name: string; short: string;
  title: string; description: string; heading: string; intro: string;
  where: { place: string; text: string }[];
  send: string[]; checks: string[];
  ethiopia: string[];
  faqs: { q: string; a: string }[];
  amharic: string;
  taxes?: { item: string; duty: string; other: string; total: string }[];
};

export const products: Product[] = [
  {
    slug: 'electric-vehicles', taxes: [{ item: 'New electric car, fully built', duty: '15%', other: '3% levy', total: 'About 39%' }], icon: 'car', name: 'Electric vehicles', short: 'BYD, Toyota, Volkswagen, Zeekr and more', amharic: 'ኤሌክትሪክ መኪናዎች',
    title: 'Import Electric Cars From China to Ethiopia',
    description: 'We source BYD, Zeekr, Volkswagen ID and other electric cars in China for buyers in Ethiopia. See models, estimated prices and what to check.',
    heading: 'Electric cars from China for Ethiopia',
    intro: 'Ethiopia no longer allows petrol and diesel car imports, so battery-electric cars are the way forward for buyers and dealers. We find the model you want in China, check the car and its papers, and arrange delivery.',
    where: [
      { place: 'Dealers and brand stores', text: 'Best for new cars with a clear trim, colour and production date.' },
      { place: 'Export traders', text: 'Useful for mixed orders and for models with stock ready to ship.' },
      { place: 'Used car markets', text: 'Lower prices, but the battery and accident history need a closer look.' },
    ],
    send: ['Brand, model and year', 'New or used', 'Battery size or driving range', 'Colour and number of cars', 'Your target price'],
    checks: ['VIN on the car matches the papers', 'Battery condition and charging test', 'Mileage, paint and body', 'Software language and charging port type', 'Keys, charger and documents'],
    ethiopia: ['Choose battery-electric models. Published guidance on hybrids is mixed, so confirm with customs before you order one.', 'Chinese cars are left-hand drive, which suits Ethiopian roads.', 'Many cars built for China use the GB/T charging port. Plan your home or business charger to match.', 'Ask about spare parts before you choose a brand. Popular models are easier to maintain.'],
    faqs: [
      { q: 'Can I buy just one car?', a: 'Yes, you can ask us about a single car. The cost per car is usually lower when several cars share a container or shipment.' },
      { q: 'Which electric cars are popular in Ethiopia?', a: 'BYD models such as the Seagull, Dolphin, Yuan Up and Atto 3 are among the best known. We can also look for Toyota bZ, Volkswagen ID, Geely, Zeekr and others.' },
      { q: 'How much will the car cost in Ethiopia?', a: 'Add the car price, freight, customs duty, taxes and local costs. Our calculator gives you a first estimate, and we then prepare a quote for the exact car.' },
    ],
  },
  {
    slug: 'building-materials', taxes: [{ item: 'Ceramic and porcelain tiles', duty: '35%', other: '10% surtax', total: 'About 74%' }, { item: 'Toilets and basins', duty: '35%', other: '10% surtax', total: 'About 74%' }, { item: 'Rebar', duty: '35%', other: '10% surtax', total: 'About 74%' }, { item: 'PVC pipes', duty: '25%', other: '10% surtax', total: 'About 61%' }], icon: 'tiles', name: 'Building and finishing materials', short: 'Tiles, doors, sanitary ware, lighting, steel', amharic: 'የግንባታና የፊኒሺንግ ዕቃዎች',
    title: 'Import Building Materials From China to Ethiopia',
    description: 'Tiles, doors, sanitary ware, lighting and fittings sourced in China for Ethiopian developers, contractors and shops. One team for sourcing and quality checks.',
    heading: 'Building and finishing materials from China',
    intro: 'We source finishing materials for apartments, hotels, offices and building material shops. Send your schedule or bill of quantities, and we find factories for each item and combine the order.',
    where: [
      { place: 'Foshan', text: 'China’s best-known centre for ceramic and porcelain tiles, with a wide choice of sanitary ware and aluminium.' },
      { place: 'Chaozhou', text: 'Ceramic toilets and basins at volume prices.' },
      { place: 'Yongkang', text: 'Steel security doors and hardware.' },
      { place: 'Zhongshan (Guzhen)', text: 'Lighting for homes, hotels and offices.' },
    ],
    send: ['Drawings, a schedule or a bill of quantities', 'Tile size, finish and total area', 'Door sizes, wall thickness and swing', 'Drain position for toilets', 'The date you need it on site'],
    checks: ['Tile shade, size and flatness across cartons', 'Door frame sizes and hardware', 'Water test on taps and cisterns', 'Voltage and fittings on lights', 'Crates, pallets and corner protection'],
    ethiopia: ['Order all tiles for one area from the same batch, with extra for cutting and breakage.', 'Tiles are heavy, so a container often reaches its weight limit before it is full. Lighter items can fill the space.', 'Lights and electrical items should suit 220 V, 50 Hz.', 'Have dry, secure storage ready before the container arrives.'],
    faqs: [
      { q: 'Can you combine tiles, doors and sanitary ware in one container?', a: 'Yes. We plan the mix by weight and volume, and collect the goods from different factories into one shipment.' },
      { q: 'Can I see samples first?', a: 'Yes. We can arrange samples or show you the product by photo and video before you approve the order.' },
      { q: 'Do you work from architectural drawings?', a: 'Yes. Send the drawings or schedules and we will turn them into a product list to price.' },
    ],
  },
  {
    slug: 'furniture', taxes: [{ item: 'Wooden furniture', duty: '35%', other: '10% surtax', total: 'About 74%' }, { item: 'Metal furniture', duty: '35%', other: '10% surtax', total: 'About 74%' }, { item: 'Plastic furniture', duty: '35%', other: '10% surtax', total: 'About 74%' }], icon: 'furniture', name: 'Furniture', short: 'Homes, offices, hotels and apartments', amharic: 'የቤትና የቢሮ ፈርኒቸር',
    title: 'Import Furniture From China to Ethiopia',
    description: 'Source home, office and hotel furniture from Foshan, Dongguan and Anji for delivery to Ethiopia. We compare factories, check quality and combine orders.',
    heading: 'Furniture from China for Ethiopia',
    intro: 'From a single apartment to a full hotel, we find furniture makers that fit your design and budget. You can choose from factory ranges or have pieces made to your sizes.',
    where: [
      { place: 'Foshan (Shunde)', text: 'The largest choice of home, hotel and office furniture, with long showroom streets.' },
      { place: 'Dongguan', text: 'Higher-end and export furniture.' },
      { place: 'Anji', text: 'Office chairs and seating.' },
    ],
    send: ['Photos or links to the style you like', 'Room sizes or a furniture layout', 'Material and colour', 'Quantity of each piece', 'Assembled or flat-packed'],
    checks: ['Frame strength and joints', 'Fabric or leather against the approved sample', 'Sizes, drawers and moving parts', 'Finish, smell and scratches', 'Carton strength and assembly parts'],
    ethiopia: ['Furniture takes a lot of space. Flat-packed pieces can lower the freight cost per item.', 'Check stair, lift and door widths before you order large sofas and wardrobes.', 'Order spare hinges, legs and fabric with the first shipment.'],
    faqs: [
      { q: 'Can furniture be made to my own size?', a: 'Many factories offer this. The minimum quantity and price depend on the piece and the material.' },
      { q: 'Can I furnish a whole apartment or hotel?', a: 'Yes. We can source furniture, lighting, curtains and accessories from different suppliers and combine them.' },
      { q: 'How do I avoid receiving something different from the photo?', a: 'We agree the materials and sizes in writing, keep an approved sample or swatch, and inspect the goods before loading.' },
    ],
  },
  {
    slug: 'machinery', taxes: [{ item: 'Excavators, loaders, bulldozers', duty: '5%', other: '3% levy', total: 'About 27%' }, { item: 'Packing, bakery and plastic machines', duty: '5%', other: '3% levy', total: 'About 27%' }, { item: 'Industrial sewing machines', duty: '5%', other: '3% levy', total: 'About 27%' }], icon: 'machine', name: 'Machinery', short: 'Construction, factory and packaging machines', amharic: 'ማሽነሪዎች',
    title: 'Import Machinery From China to Ethiopia',
    description: 'Construction, food processing, packaging and small factory machines sourced in China for Ethiopian businesses, with test videos and inspection before shipping.',
    heading: 'Machinery from China for Ethiopian businesses',
    intro: 'Buying a machine is not like buying a carton of goods. The capacity, power supply, spare parts and support matter as much as the price. We compare manufacturers on all of them.',
    where: [
      { place: 'Shandong and Henan', text: 'Construction, block making, milling and food processing machines.' },
      { place: 'Wenzhou and Ruian', text: 'Packaging, paper and printing machines.' },
      { place: 'Guangdong', text: 'Plastics, woodworking and light industrial equipment.' },
      { place: 'Jiangsu', text: 'Metalworking and heavier industrial equipment.' },
    ],
    send: ['What you want to produce', 'Output per hour or per day', 'Your raw material', 'Power available: single or three phase', 'Space and height in your workshop'],
    checks: ['A running test with your material when possible', 'Motor, voltage and control panel', 'Serial number and nameplate', 'Manuals and wiring diagrams in English', 'Spare parts packed with the machine'],
    ethiopia: ['Ask for 380 V three-phase or 220 V single-phase at 50 Hz to match your supply.', 'Investors with the right permit may be able to import listed capital goods free of duty. Check with the Ethiopian Investment Commission before you order.', 'Order wearing parts such as belts, blades and seals with the machine.'],
    faqs: [
      { q: 'Can I see the machine working before I pay the balance?', a: 'We ask the factory for a running test and can attend or record it for you.' },
      { q: 'Can you find a full production line?', a: 'Yes. Tell us the product and the daily output, and we look for suppliers that can deliver the complete line.' },
      { q: 'What about installation?', a: 'Some manufacturers offer video support or send a technician. We ask for this and its cost when we request quotes.' },
    ],
  },
  {
    slug: 'electronics', taxes: [{ item: 'Smartphones and laptops', duty: '15%', other: '3% levy', total: 'About 39%' }, { item: 'Solar panels, solar inverters and solar batteries', duty: '5%', other: '3% levy', total: 'About 27%' }, { item: 'Small home appliances', duty: '35%', other: '10% surtax', total: 'About 74%' }], icon: 'phone', name: 'Electronics and appliances', short: 'Phones, solar, home appliances, equipment', amharic: 'ኤሌክትሮኒክስ',
    title: 'Import Electronics From China to Ethiopia',
    description: 'Source phones and accessories, solar products and home appliances in China for shops and distributors in Ethiopia, with function tests before shipping.',
    heading: 'Electronics and appliances from China',
    intro: 'We source electronics for shops, distributors and projects: phone accessories, solar products, home appliances, security cameras and more. We look for suppliers that can repeat the same quality on your next order.',
    where: [
      { place: 'Shenzhen', text: 'Phones, accessories, cameras, smart devices and components.' },
      { place: 'Foshan (Shunde)', text: 'Fridges, cookers and larger home appliances.' },
      { place: 'Cixi and Ningbo', text: 'Small kitchen and home appliances.' },
      { place: 'Yiwu', text: 'Low-cost accessories in mixed quantities.' },
    ],
    send: ['Model, photo or link', 'Key specification: capacity, wattage, storage', 'Your brand or the factory brand', 'Plug type', 'Quantity and target price'],
    checks: ['Power-on and function test', 'Real capacity against the label', 'Plug, voltage and cable', 'Model numbers and packaging', 'Defect rate on a random sample'],
    ethiopia: ['Products should suit 220 V, 50 Hz and plugs used in Ethiopia.', 'Phones, radios and other communication devices can need approval. Check before ordering.', 'Goods with lithium batteries have special shipping rules.'],
    faqs: [
      { q: 'Can I put my own brand on the product?', a: 'Often yes. Factories set a minimum quantity for printing a logo or changing the box.' },
      { q: 'Can you supply branded phones?', a: 'We can check authorised sources. We do not source copies of famous brands.' },
      { q: 'What about warranty?', a: 'We ask the supplier about warranty terms and spare units, and include them in the order agreement.' },
    ],
  },
  {
    slug: 'textiles', taxes: [{ item: 'Cotton T-shirts', duty: '35%', other: '5% excise, 10% surtax', total: 'About 82%' }], icon: 'shirt', name: 'Textiles and apparel', short: 'Clothing, shoes, bags and fabric', amharic: 'ጨርቃ ጨርቅና አልባሳት',
    title: 'Import Clothes, Shoes and Fabric From China to Ethiopia',
    description: 'Clothing, shoes, bags and fabric sourced from Guangzhou, Keqiao and Yiwu for Ethiopian shops and manufacturers. Samples and size checks before shipping.',
    heading: 'Clothing, shoes and fabric from China',
    intro: 'We source ready stock for shops that need fast fashion, and made-to-order goods for uniforms, brands and wholesalers. For garment makers, we also source fabric, zips, buttons and thread.',
    where: [
      { place: 'Guangzhou', text: 'Fashion clothing, bags and shoes, with stock you can buy in mixed styles.' },
      { place: 'Keqiao (Shaoxing)', text: 'One of the world’s largest fabric markets.' },
      { place: 'Huzhou (Zhili)', text: 'Children’s clothing.' },
      { place: 'Wenzhou and Jinjiang', text: 'Shoes and sportswear.' },
    ],
    send: ['Photos of the style', 'Fabric type and weight', 'Size range and quantity per size', 'Colours', 'Your label and packaging needs'],
    checks: ['Measurements against the size chart', 'Fabric weight, colour and shrinkage', 'Stitching, zips and buttons', 'Quantity per size and colour', 'Labels and carton marks'],
    ethiopia: ['Chinese sizes run small. Order by measurements, not only by S, M and L.', 'Clothing can face high import duty, so work out the full cost before you choose a style.', 'Order early for holidays and the school season.'],
    faqs: [
      { q: 'Can I buy small quantities?', a: 'Yes, from ready stock. Made-to-order clothing usually needs a minimum per colour or style.' },
      { q: 'Can you make uniforms with our logo?', a: 'Yes. Send your logo, colours and size list, and we will arrange a sample first.' },
      { q: 'Do you source fabric for tailors and factories?', a: 'Yes. We can send swatches from fabric suppliers before you order rolls.' },
    ],
  },
  {
    slug: 'raw-materials', icon: 'factory', name: 'Raw materials', short: 'Inputs for factories and workshops', amharic: 'ጥሬ ዕቃዎች',
    title: 'Import Raw Materials From China for Ethiopian Factories',
    description: 'Plastic resin, packaging film, metals, fabric and other factory inputs sourced in China for manufacturers in Ethiopia, with test reports and repeat supply.',
    heading: 'Raw materials for Ethiopian factories',
    intro: 'A production line stops when material is late or different from the last batch. We source factory inputs with the grade written into the order, and look for suppliers who can deliver again and again.',
    where: [
      { place: 'Yuyao and Ningbo', text: 'Plastic resin and compounds.' },
      { place: 'Shandong and Hebei', text: 'Steel, chemicals and industrial inputs.' },
      { place: 'Zhejiang and Jiangsu', text: 'Yarn, fabric, films and packaging.' },
      { place: 'Guangdong', text: 'Aluminium, foams and components.' },
    ],
    send: ['Material name and grade', 'Technical data sheet, if you have one', 'Monthly quantity', 'What you make with it', 'Packaging: bags, rolls, drums or coils'],
    checks: ['Grade and batch number', 'Test report from the producer', 'Sample against your current material', 'Net weight', 'Moisture protection and pallets'],
    ethiopia: ['Some raw materials pay less tax than finished goods, so the correct HS code matters.', 'Order the next batch before the current one is half used. Sea transport and clearance take weeks.', 'Chemicals can need a safety data sheet and special permission.'],
    faqs: [
      { q: 'Can you match the material I already use?', a: 'Send the data sheet or a small sample, and we will ask suppliers for an equal grade to test.' },
      { q: 'Can you arrange regular monthly supply?', a: 'Yes. We can plan repeat orders around your production and stock level.' },
      { q: 'Do you supply packaging as well?', a: 'Yes. We can look for printed bags, film, bottles, caps, cartons and labels.' },
    ],
  },
  {
    slug: 'yiwu-market', icon: 'bag', name: 'Yiwu market goods', short: 'Household items, accessories, small commodities', amharic: 'ከዪው ገበያ የተለያዩ ዕቃዎች',
    title: 'Yiwu Buying Agent for Ethiopia',
    description: 'Beyliana is based in Yiwu. We buy household goods, toys, accessories and gifts in mixed quantities for shops and wholesalers in Ethiopia.',
    heading: 'Your buying team in Yiwu market',
    intro: 'Yiwu is one of the world’s largest wholesale markets for small goods, and it is where our China office is. We walk the market for you, compare stalls, and bring many small orders together into one shipment.',
    where: [
      { place: 'Toys, flowers and jewellery', text: 'Good for gift shops and holiday seasons.' },
      { place: 'Hardware, bags and small appliances', text: 'Everyday goods with steady demand.' },
      { place: 'Stationery, sports and cosmetics tools', text: 'Useful for schools, supermarkets and beauty shops.' },
      { place: 'Household goods and textiles', text: 'Kitchen items, towels, socks and storage.' },
    ],
    send: ['Photos of the items', 'Cartons or pieces of each item', 'Your price limit', 'Your shop type and city', 'Any season or event you are buying for'],
    checks: ['Goods match the chosen sample', 'Pieces per carton', 'Colours and mix', 'Broken or missing pieces', 'Carton marks for easy sorting in Ethiopia'],
    ethiopia: ['Many stalls sell by the carton, so you can test several products without a large factory order.', 'Every item still needs a correct line on the invoice and packing list.', 'Buy for Meskel, Enkutatash, Gena, Fasika, Ramadan and the school season months ahead.'],
    faqs: [
      { q: 'Do I need to travel to Yiwu?', a: 'No. We can send photos, prices and videos from the market. If you do come, our office is here to help you.' },
      { q: 'Can I mix many products in one shipment?', a: 'Yes. That is what Yiwu is good for. We collect the cartons, count them and pack them as one order.' },
      { q: 'Do you also buy from 1688?', a: 'Yes. We can compare market prices with sellers on 1688 and order from the better source.' },
    ],
  },
];
