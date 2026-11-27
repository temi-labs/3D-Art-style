export interface FigurineItem {
  id: string;
  src: string;
  bg: string;
  panel: string;
  name: string;
  edition: string;
  material: string;
  dimensions: string;
  colorway: string;
  description: string;
}

export const IMAGES: FigurineItem[] = [
  {
    id: 'coral-edition',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    bg: '#F4845F',
    panel: '#F79B7F',
    name: 'Figurine 01 — Coral',
    edition: 'Series 01',
    material: 'Matte Vinyl & Cast Resin',
    dimensions: '18 cm',
    colorway: 'Sunset Coral',
    description:
      'Hand-finished collectible sculpt featuring crisp silhouette geometry, satin-matte pigment layering, and weighted display balance.',
  },
  {
    id: 'mint-edition',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    bg: '#6BBF7A',
    panel: '#85CC92',
    name: 'Figurine 02 — Mint',
    edition: 'Series 01',
    material: 'Matte Vinyl & Cast Resin',
    dimensions: '18 cm',
    colorway: 'Meadow Mint',
    description:
      'Precision-molded 3D character edition finished in vibrant meadow green with soft-touch surface coating and seamless seam lines.',
  },
  {
    id: 'rose-edition',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#E882B4',
    panel: '#ED9DC4',
    name: 'Figurine 03 — Rose',
    edition: 'Series 01',
    material: 'Matte Vinyl & Cast Resin',
    dimensions: '18 cm',
    colorway: 'Blossom Rose',
    description:
      'Sculptural studio edition crafted for shelf presence, pairing expressive proportions with UV-resistant pastel rose pigments.',
  },
  {
    id: 'sky-edition',
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
    name: 'Figurine 04 — Sky',
    edition: 'Series 01',
    material: 'Matte Vinyl & Cast Resin',
    dimensions: '18 cm',
    colorway: 'Clear Sky',
    description:
      'Collector-grade 3D character piece shipped fully assembled in protective studio packaging with numbered edition markings.',
  },
];
