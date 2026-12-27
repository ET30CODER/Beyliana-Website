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
