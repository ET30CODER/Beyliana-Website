/* Cost estimate for Ethiopia. Rates checked December 2026, with the Ministry of Finance tariff letter of 22 December 2026. */
import type { IconName } from '@/components/Icon';

export const USD_TO_ETB = 164.69; // CBE cash selling rate, 22 December 2026

export type Goods = { id: string; icon: IconName; en: string; am: string; duty: number; excise: number; surtax: number };
export const goods: Goods[] = [
  { id: 'car', icon: 'car', en: 'Electric car', am: 'ኤሌክትሪክ መኪና', duty: 15, excise: 0, surtax: 0 },
  { id: 'building', icon: 'tiles', en: 'Tiles and building materials', am: 'ሴራሚክና የግንባታ ዕቃ', duty: 35, excise: 0, surtax: 10 },
  { id: 'furniture', icon: 'furniture', en: 'Furniture', am: 'ፈርኒቸር', duty: 35, excise: 0, surtax: 10 },
  { id: 'clothes', icon: 'shirt', en: 'Clothes', am: 'ልብስ', duty: 35, excise: 5, surtax: 10 },
  { id: 'phones', icon: 'phone', en: 'Phones and laptops', am: 'ስልክና ላፕቶፕ', duty: 15, excise: 0, surtax: 0 },
  { id: 'appliances', icon: 'fridge', en: 'Small home appliances', am: 'አነስተኛ የቤት ውስጥ የኤሌክትሪክ ዕቃ', duty: 35, excise: 0, surtax: 10 },
  { id: 'solar', icon: 'sun', en: 'Solar panels and batteries', am: 'ሶላር ፓነልና ባትሪ', duty: 5, excise: 0, surtax: 0 },
  { id: 'parts', icon: 'parts', en: 'Car spare parts', am: 'የመኪና መለዋወጫ', duty: 25, excise: 0, surtax: 10 },
  { id: 'machines', icon: 'machine', en: 'Factory and building machines', am: 'የፋብሪካና የግንባታ ማሽነሪ', duty: 5, excise: 0, surtax: 0 },
  { id: 'other', icon: 'box', en: 'Something else', am: 'ሌላ ዕቃ', duty: 35, excise: 0, surtax: 10 },
];

/* What exactly are they buying? cbm is the usual packed space of one unit in cubic metres. It is only used to suggest the order size.
   heavy: the weight fills a container before the space does. duty: when it differs from the group. example: a sample number for the empty boxes. */
export type Unit = 'piece' | 'sqm' | 'pair' | 'machine';
export type Kind = { id: string; en: string; am: string; unit: Unit; cbm: number; example: [number, number]; heavy?: boolean; duty?: number };
export const kinds: Record<string, Kind[]> = {
  building: [
    { id: 'tiles', en: 'Floor or wall tiles', am: 'የወለል ወይም የግድግዳ ሴራሚክ', unit: 'sqm', cbm: 0.023, heavy: true, example: [6, 1000] },
    { id: 'toilet', en: 'Toilets', am: 'የሽንት ቤት መቀመጫ', unit: 'piece', cbm: 0.25, example: [50, 100] },
    { id: 'basin', en: 'Wash basins', am: 'የእጅ መታጠቢያ ሳህን', unit: 'piece', cbm: 0.08, example: [25, 100] },
    { id: 'pvc', en: 'PVC pipes', am: 'የፒቪሲ ቧንቧ', unit: 'piece', cbm: 0.03, duty: 25, example: [5, 500] },
  ],
  furniture: [
    { id: 'sofa', en: 'Sofa sets', am: 'ሶፋ', unit: 'piece', cbm: 2, example: [300, 10] },
    { id: 'bed', en: 'Beds', am: 'አልጋ', unit: 'piece', cbm: 0.6, example: [150, 20] },
    { id: 'wardrobe', en: 'Wardrobes', am: 'ቁም ሳጥን', unit: 'piece', cbm: 0.5, example: [150, 20] },
    { id: 'table', en: 'Tables', am: 'ጠረጴዛ', unit: 'piece', cbm: 0.3, example: [80, 50] },
    { id: 'chair', en: 'Chairs', am: 'ወንበር', unit: 'piece', cbm: 0.12, example: [30, 200] },
  ],
  clothes: [
    { id: 'tshirt', en: 'T-shirts and shirts', am: 'ቲሸርትና ሸሚዝ', unit: 'piece', cbm: 0.0008, example: [3, 1000] },
    { id: 'jeans', en: 'Trousers and jeans', am: 'ሱሪና ጂንስ', unit: 'piece', cbm: 0.002, example: [8, 500] },
    { id: 'dress', en: 'Dresses', am: 'ቀሚስ', unit: 'piece', cbm: 0.0015, example: [8, 500] },
    { id: 'jacket', en: 'Jackets', am: 'ጃኬት', unit: 'piece', cbm: 0.0065, example: [15, 300] },
  ],
  phones: [
    { id: 'phone', en: 'Mobile phones', am: 'ሞባይል ስልክ', unit: 'piece', cbm: 0.0015, example: [100, 50] },
    { id: 'laptop', en: 'Laptops', am: 'ላፕቶፕ', unit: 'piece', cbm: 0.008, example: [300, 20] },
  ],
  appliances: [{ id: 'appliance', en: 'Small home appliances', am: 'አነስተኛ የቤት ዕቃ', unit: 'piece', cbm: 0.02, example: [15, 300] }],
  solar: [
    { id: 'panel', en: 'Solar panels', am: 'ሶላር ፓነል', unit: 'piece', cbm: 0.11, example: [70, 100] },
    { id: 'battery', en: 'Solar batteries', am: 'የሶላር ባትሪ', unit: 'piece', cbm: 0.1, example: [600, 10] },
    { id: 'inverter', en: 'Solar inverters', am: 'የሶላር ኢንቨርተር', unit: 'piece', cbm: 0.06, example: [300, 10] },
  ],
  machines: [
    { id: 'digger', en: 'Excavator or loader', am: 'ኤክስካቫተር ወይም ሎደር', unit: 'machine', cbm: 60, example: [45000, 1] },
    { id: 'sewing', en: 'Sewing machines', am: 'የልብስ ስፌት ማሽን', unit: 'machine', cbm: 0.25, example: [250, 20] },
    { id: 'packing', en: 'Packing machine', am: 'የማሸጊያ ማሽን', unit: 'machine', cbm: 3, example: [5000, 1] },
    { id: 'bakery', en: 'Bakery machine', am: 'የዳቦ መጋገሪያ ማሽን', unit: 'machine', cbm: 3, example: [3000, 1] },
    { id: 'plastic', en: 'Plastic machine', am: 'የፕላስቲክ ማምረቻ ማሽን', unit: 'machine', cbm: 25, example: [20000, 1] },
  ],
  parts: [{ id: 'part', en: 'Car spare parts', am: 'የመኪና መለዋወጫ', unit: 'piece', cbm: 0.02, example: [20, 100] }],
  other: [{ id: 'other', en: 'Something else', am: 'ሌላ ዕቃ', unit: 'piece', cbm: 0, example: [10, 200] }],
};

/* Suggest an order size, and how many containers, from the space the goods need. */
export function suggest(kind: Kind, count: number): { size: string; containers: number } | null {
  const space = kind.cbm * count;
  if (space <= 0) return null;
  if (space <= 1.5) return { size: 'boxes', containers: 1 };
  if (space <= 14) return { size: 'truck', containers: 1 };
  if (space <= 28) return { size: 'c20', containers: 1 };
  if (kind.heavy) return { size: 'c20', containers: Math.ceil(space / 28) };
  return { size: 'c40', containers: Math.ceil(space / 65) };
}

/* Sea freight to Djibouti, and local handling with transport to Addis Ababa, in USD. */
export const sizes = [
  { id: 'boxes', en: 'A few boxes', enHelp: 'About the size of a fridge', am: 'ጥቂት ካርቶኖች', amHelp: 'የአንድ ፍሪጅ ያህል', sea: 175, local: 45 },
  { id: 'truck', en: 'A small truck', enHelp: 'About one Isuzu load', am: 'አንድ አነስተኛ መኪና', amHelp: 'አንድ አይሱዙ ያህል', sea: 1750, local: 450 },
  { id: 'c20', en: '20-foot container', enHelp: 'The small container', am: 'ባለ 20 ጫማ ኮንቴይነር', amHelp: 'ትንሹ ኮንቴይነር', sea: 3900, local: 1800 },
  { id: 'c40', en: '40-foot container', enHelp: 'The big container', am: 'ባለ 40 ጫማ ኮንቴይነር', amHelp: 'ትልቁ ኮንቴይነር', sea: 5000, local: 2200 },
];

export function taxes(cif: number, rate: { duty: number; excise: number; surtax: number }) {
  const duty = (cif * rate.duty) / 100;
  const excise = ((cif + duty) * rate.excise) / 100;
  const surtax = ((cif + duty + excise) * rate.surtax) / 100;
  const levy = rate.surtax > 0 ? 0 : cif * 0.03;
  const vat = (cif + duty + excise + surtax + levy) * 0.15;
  const withholding = cif * 0.03;
  return { duty, excise, surtax, levy, vat, withholding, total: duty + excise + surtax + levy + vat + withholding };
}
