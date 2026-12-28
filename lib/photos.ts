/* Beyliana's own photos from Instagram, in public/images/real. width and height are of the largest file. */
export type Photo = { file: string; width: number; height: number; large?: boolean; alt: string };
const photo = (file: string, width: number, height: number, alt: string, large = true): Photo => ({ file, width, height, large, alt });

export const photos = {
  crates: photo('container-wooden-crates', 960, 1107, 'Wooden crates tied down inside an open container'),
  bales: photo('truck-container-bales', 960, 1116, 'Container on a truck, full of packed bales'),
  loading: photo('loading-container-inside', 640, 545, 'Worker loading cartons and bales into a container'),
  kitchen: photo('kitchenware-shelf', 480, 478, 'Colourful kitchen tools on a market shelf in Yiwu', false),
  bags: photo('bags-shelf', 735, 490, 'Backpacks and bags on the shelves of a supplier'),
  machine: photo('seeding-machine', 864, 1152, 'Seeding machine shown at a trade fair in China'),
  team: photo('team-in-shop', 960, 1076, 'Beyliana team member in a bag showroom in China'),
  film: photo('packaging-film-rolls', 960, 743, 'Rolls of packaging material at a factory'),
  jewellery: photo('jewellery-tray', 960, 922, 'Tray of bracelets with price labels'),
  decorations: photo('decorations-stand', 864, 1094, 'Paper decorations on display at a trade fair'),
  lamps: photo('led-lamps-speakers', 960, 959, 'LED party lamp and small speakers'),
  office: photo('office-logo-wall', 960, 707, 'Beyliana logo on the wall of the office in Yiwu'),
  pipes: photo('steel-pipes', 960, 960, 'Bundles of round steel pipes'),
  tubes: photo('steel-tubes-warehouse', 960, 960, 'Square steel tubes stacked in a warehouse'),
  vases: photo('glass-vases', 919, 919, 'Glass vases on showroom shelves'),
  car: photo('vw-id4-white', 960, 544, 'White Volkswagen ID.4 electric cars in China'),
} satisfies Record<string, Photo>;

/* One or two photos for each product page. The first one is also on the home page. Furniture waits for a real photo. */
export const productPhotos: Record<string, Photo[]> = {
  'electric-vehicles': [photos.car],
  'building-materials': [photos.pipes, photos.tubes],
  machinery: [photos.machine],
  electronics: [photos.lamps],
  textiles: [photos.bags],
  'raw-materials': [photos.film, photos.tubes],
  'yiwu-market': [photos.kitchen, photos.jewellery, photos.decorations, photos.vases],
};
