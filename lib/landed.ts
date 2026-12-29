/* Cost estimate for Ethiopia. Rates checked December 2026, with the Ministry of Finance tariff letter of 22 December 2026. */
import type { IconName } from '@/components/Icon';

export const USD_TO_ETB = 164.69; // CBE cash selling rate, 22 December 2026

export type Goods = { id: string; icon: IconName; en: string; am: string; zh: string; duty: number; excise: number; surtax: number };
export const goods: Goods[] = [
  { id: 'car', icon: 'car', en: 'Electric car', am: 'ኤሌክትሪክ መኪና', zh: '电动汽车', duty: 15, excise: 0, surtax: 0 },
  { id: 'building', icon: 'tiles', en: 'Tiles and building materials', am: 'ሴራሚክና የግንባታ ዕቃ', zh: '瓷砖和建材', duty: 35, excise: 0, surtax: 10 },
  { id: 'furniture', icon: 'furniture', en: 'Furniture', am: 'ፈርኒቸር', zh: '家具', duty: 35, excise: 0, surtax: 10 },
  { id: 'clothes', icon: 'shirt', en: 'Clothes', am: 'ልብስ', zh: '服装', duty: 35, excise: 5, surtax: 10 },
  { id: 'phones', icon: 'phone', en: 'Phones and laptops', am: 'ስልክና ላፕቶፕ', zh: '手机和笔记本电脑', duty: 15, excise: 0, surtax: 0 },
  { id: 'appliances', icon: 'fridge', en: 'Small home appliances', am: 'አነስተኛ የቤት ውስጥ የኤሌክትሪክ ዕቃ', zh: '小家电', duty: 35, excise: 0, surtax: 10 },
  { id: 'solar', icon: 'sun', en: 'Solar panels and batteries', am: 'ሶላር ፓነልና ባትሪ', zh: '太阳能板和电池', duty: 5, excise: 0, surtax: 0 },
  { id: 'parts', icon: 'parts', en: 'Car spare parts', am: 'የመኪና መለዋወጫ', zh: '汽车配件', duty: 25, excise: 0, surtax: 10 },
  { id: 'machines', icon: 'machine', en: 'Factory and building machines', am: 'የፋብሪካና የግንባታ ማሽነሪ', zh: '工厂和工程机械', duty: 5, excise: 0, surtax: 0 },
  { id: 'other', icon: 'box', en: 'Something else', am: 'ሌላ ዕቃ', zh: '其他', duty: 35, excise: 0, surtax: 10 },
];

/* What exactly are they buying? cbm is the usual packed space of one unit in cubic metres. It is only used to suggest the order size.
   heavy: the weight fills a container before the space does. duty: when it differs from the group.
   highest: we could not confirm the exact rate, so the group's 35% (the highest duty) is used and the page says so. example: a sample number for the empty boxes. */
export type Unit = 'piece' | 'sqm' | 'pair' | 'machine';
export type Kind = { id: string; en: string; am: string; zh: string; unit: Unit; cbm: number; example: [number, number]; heavy?: boolean; duty?: number; highest?: boolean };
export const kinds: Record<string, Kind[]> = {
  building: [
    { id: 'tiles', en: 'Floor or wall tiles', am: 'የወለል ወይም የግድግዳ ሴራሚክ', zh: '地砖或墙砖', unit: 'sqm', cbm: 0.023, heavy: true, example: [6, 1000] },
    { id: 'toilet', en: 'Toilets', am: 'የሽንት ቤት መቀመጫ', zh: '马桶', unit: 'piece', cbm: 0.25, example: [50, 100] },
    { id: 'basin', en: 'Wash basins', am: 'የእጅ መታጠቢያ ሳህን', zh: '洗手盆', unit: 'piece', cbm: 0.08, example: [25, 100] },
    { id: 'pvc', en: 'PVC pipes', am: 'የፒቪሲ ቧንቧ', zh: 'PVC 管', unit: 'piece', cbm: 0.03, duty: 25, example: [5, 500] },
    { id: 'taps', en: 'Taps and showers', am: 'የውሃ ቧንቧ መክፈቻና ሻወር', zh: '水龙头和淋浴', unit: 'piece', cbm: 0.01, highest: true, example: [20, 100] },
    { id: 'doors', en: 'Doors', am: 'በር', zh: '门', unit: 'piece', cbm: 0.12, highest: true, example: [90, 50] },
    { id: 'lights', en: 'Lights', am: 'መብራት', zh: '灯具', unit: 'piece', cbm: 0.015, highest: true, example: [10, 200] },
    { id: 'finishing', en: 'Other finishing goods', am: 'ሌላ የፊኒሺንግ ዕቃ', zh: '其他装修材料', unit: 'piece', cbm: 0, highest: true, example: [10, 100] },
  ],
  furniture: [
    { id: 'sofa', en: 'Sofa sets', am: 'ሶፋ', zh: '沙发', unit: 'piece', cbm: 2, example: [300, 10] },
    { id: 'bed', en: 'Beds', am: 'አልጋ', zh: '床', unit: 'piece', cbm: 0.6, example: [150, 20] },
    { id: 'wardrobe', en: 'Wardrobes', am: 'ቁም ሳጥን', zh: '衣柜', unit: 'piece', cbm: 0.5, example: [150, 20] },
    { id: 'table', en: 'Tables', am: 'ጠረጴዛ', zh: '桌子', unit: 'piece', cbm: 0.3, example: [80, 50] },
    { id: 'chair', en: 'Chairs', am: 'ወንበር', zh: '椅子', unit: 'piece', cbm: 0.12, example: [30, 200] },
  ],
  clothes: [
    { id: 'tshirt', en: 'T-shirts and shirts', am: 'ቲሸርትና ሸሚዝ', zh: 'T 恤和衬衫', unit: 'piece', cbm: 0.0008, example: [3, 1000] },
    { id: 'jeans', en: 'Trousers and jeans', am: 'ሱሪና ጂንስ', zh: '裤子和牛仔裤', unit: 'piece', cbm: 0.002, example: [8, 500] },
    { id: 'dress', en: 'Dresses', am: 'ቀሚስ', zh: '连衣裙', unit: 'piece', cbm: 0.0015, example: [8, 500] },
    { id: 'jacket', en: 'Jackets', am: 'ጃኬት', zh: '夹克', unit: 'piece', cbm: 0.0065, example: [15, 300] },
  ],
  phones: [
    { id: 'phone', en: 'Mobile phones', am: 'ሞባይል ስልክ', zh: '手机', unit: 'piece', cbm: 0.0015, example: [100, 50] },
    { id: 'laptop', en: 'Laptops', am: 'ላፕቶፕ', zh: '笔记本电脑', unit: 'piece', cbm: 0.008, example: [300, 20] },
  ],
  appliances: [{ id: 'appliance', en: 'Small home appliances', am: 'አነስተኛ የቤት ዕቃ', zh: '小家电', unit: 'piece', cbm: 0.02, example: [15, 300] }],
  solar: [
    { id: 'panel', en: 'Solar panels', am: 'ሶላር ፓነል', zh: '太阳能板', unit: 'piece', cbm: 0.11, example: [70, 100] },
    { id: 'battery', en: 'Solar batteries', am: 'የሶላር ባትሪ', zh: '太阳能电池', unit: 'piece', cbm: 0.1, example: [600, 10] },
    { id: 'inverter', en: 'Solar inverters', am: 'የሶላር ኢንቨርተር', zh: '太阳能逆变器', unit: 'piece', cbm: 0.06, example: [300, 10] },
  ],
  machines: [
    { id: 'digger', en: 'Excavator or loader', am: 'ኤክስካቫተር ወይም ሎደር', zh: '挖掘机或装载机', unit: 'machine', cbm: 60, example: [45000, 1] },
    { id: 'sewing', en: 'Sewing machines', am: 'የልብስ ስፌት ማሽን', zh: '缝纫机', unit: 'machine', cbm: 0.25, example: [250, 20] },
    { id: 'packing', en: 'Packing machine', am: 'የማሸጊያ ማሽን', zh: '包装机', unit: 'machine', cbm: 3, example: [5000, 1] },
    { id: 'bakery', en: 'Bakery machine', am: 'የዳቦ መጋገሪያ ማሽን', zh: '烘焙机械', unit: 'machine', cbm: 3, example: [3000, 1] },
    { id: 'plastic', en: 'Plastic machine', am: 'የፕላስቲክ ማምረቻ ማሽን', zh: '塑料机械', unit: 'machine', cbm: 25, example: [20000, 1] },
  ],
  parts: [{ id: 'part', en: 'Car spare parts', am: 'የመኪና መለዋወጫ', zh: '汽车配件', unit: 'piece', cbm: 0.02, example: [20, 100] }],
  other: [{ id: 'other', en: 'Something else', am: 'ሌላ ዕቃ', zh: '其他', unit: 'piece', cbm: 0, example: [10, 200] }],
};

/* Sea freight to Djibouti, and local handling with transport to Addis Ababa, in USD. */
export const sizes = [
  { id: 'boxes', en: 'A few boxes', enHelp: 'About the size of a fridge', am: 'ጥቂት ካርቶኖች', amHelp: 'የአንድ ፍሪጅ ያህል', zh: '几个纸箱', zhHelp: '约一台冰箱大小', sea: 175, local: 45 },
  { id: 'truck', en: 'A small truck', enHelp: 'About one Isuzu load', am: 'አንድ አነስተኛ መኪና', amHelp: 'አንድ አይሱዙ ያህል', zh: '一辆小货车', zhHelp: '约一辆轻型货车', sea: 1750, local: 450 },
  { id: 'c20', en: '20-foot container', enHelp: 'The small container', am: 'ባለ 20 ጫማ ኮንቴይነር', amHelp: 'ትንሹ ኮንቴይነር', zh: '20 尺柜', zhHelp: '小柜', sea: 3900, local: 1800 },
  { id: 'c40', en: '40-foot container', enHelp: 'The big container', am: 'ባለ 40 ጫማ ኮንቴይነር', amHelp: 'ትልቁ ኮንቴይነር', zh: '40 尺柜', zhHelp: '大柜', sea: 5000, local: 2200 },
];

/* How full a size is with these goods: 1 means full. space is in cubic metres.
   For heavy goods it stands for weight: 28 is the most one container may carry, and they really take about 40% of it. */
export type Load = { space: number; heavy?: boolean };
const HEAVY_VOLUME = 0.4;
export const heavySpace = (cubicMetres: number) => cubicMetres / HEAVY_VOLUME; // real carton volume to the number used here
export function filled(items: Load[], sizeId: string, containers = 1): number {
  const sum = (heavy: boolean) => items.reduce((total, item) => total + (Boolean(item.heavy) === heavy ? item.space : 0), 0);
  const weight = sum(true);
  if (sizeId === 'boxes' || sizeId === 'truck') return (sum(false) + weight) / (sizeId === 'boxes' ? 1.5 : 14);
  return Math.max(weight / 28, (sum(false) + weight * HEAVY_VOLUME) / (sizeId === 'c20' ? 28 : 65)) / containers;
}
export const needed = (items: Load[], sizeId: string) => Math.max(1, Math.ceil(filled(items, sizeId) - 0.001));

/* Suggest the size of the whole order: the smallest that fits, or the cheaper kind of container. */
export function suggest(items: Load[]): { size: string; containers: number } | null {
  if (!items.length) return null;
  for (const size of ['boxes', 'truck']) if (filled(items, size) <= 1) return { size, containers: 1 };
  const price = (id: string) => { const size = sizes.find((item) => item.id === id)!; return (size.sea + size.local) * needed(items, id); };
  const size = price('c20') <= price('c40') ? 'c20' : 'c40';
  return { size, containers: needed(items, size) };
}

export function taxes(cif: number, rate: { duty: number; excise: number; surtax: number }) {
  const duty = (cif * rate.duty) / 100;
  const excise = ((cif + duty) * rate.excise) / 100;
  const surtax = ((cif + duty + excise) * rate.surtax) / 100;
  const levy = rate.surtax > 0 ? 0 : cif * 0.03;
  const vat = (cif + duty + excise + surtax + levy) * 0.15;
  const withholding = cif * 0.03;
  return { duty, excise, surtax, levy, vat, withholding, total: duty + excise + surtax + levy + vat + withholding };
}
