export type FlowerId =
  | 'rose'
  | 'peony'
  | 'tulip'
  | 'daisy'
  | 'lily'
  | 'orchid'
  | 'camellia'
  | 'lotus';

export type FlowerCategory =
  | 'All flowers'
  | 'Everyday'
  | 'Celebration'
  | 'New beginnings'
  | 'Appreciation'
  | 'Peaceful moments';

export type Flower = {
  id: FlowerId;
  name: string;
  meaning: string;
  description: string;
  categories: FlowerCategory[];
  image: string;
  imageAlt: string;
};

export const flowers: Flower[] = [
  {
    id: 'rose',
    name: 'Rose',
    meaning: 'Affection & devotion',
    description: 'A classic bloom that has long stood for admiration and care.',
    categories: ['Everyday', 'Celebration', 'Appreciation'],
    image: '/images/flowers/rose.webp',
    imageAlt: 'Studio botanical rendering of a coral garden rose with leaves',
  },
  {
    id: 'peony',
    name: 'Peony',
    meaning: 'Prosperity & good fortune',
    description: 'A full, layered flower associated with welcome and abundance.',
    categories: ['Celebration', 'Appreciation'],
    image: '/images/flowers/peony.webp',
    imageAlt: 'Studio botanical rendering of a soft pink peony',
  },
  {
    id: 'tulip',
    name: 'Tulip',
    meaning: 'Fresh beginnings',
    description: 'A spring favourite that marks a change of season or a new start.',
    categories: ['Everyday', 'New beginnings', 'Celebration'],
    image: '/images/flowers/tulip.webp',
    imageAlt: 'Studio botanical rendering of a warm coral tulip with leaves',
  },
  {
    id: 'daisy',
    name: 'Daisy',
    meaning: 'Joy & simplicity',
    description: 'A bright, open bloom that brings an easy, sunny note.',
    categories: ['Everyday', 'Appreciation'],
    image: '/images/flowers/daisy.webp',
    imageAlt: 'Studio botanical rendering of a white daisy with a golden centre',
  },
  {
    id: 'lily',
    name: 'Lily',
    meaning: 'Renewal & calm',
    description: 'An elegant flower connected with quiet, considered moments.',
    categories: ['New beginnings', 'Peaceful moments'],
    image: '/images/flowers/lily.webp',
    imageAlt: 'Studio botanical rendering of a pale lily with a leafy stem',
  },
  {
    id: 'orchid',
    name: 'Orchid',
    meaning: 'Admiration & distinction',
    description: 'A sculptural bloom often chosen for its unusual form and detail.',
    categories: ['Everyday', 'Celebration', 'Appreciation'],
    image: '/images/flowers/orchid.webp',
    imageAlt: 'Studio botanical rendering of an ivory-blush orchid',
  },
  {
    id: 'camellia',
    name: 'Camellia',
    meaning: 'Steadfastness & regard',
    description: 'A winter-flowering favourite with layered petals and glossy leaves.',
    categories: ['Everyday', 'Appreciation', 'Peaceful moments'],
    image: '/images/flowers/camellia.webp',
    imageAlt: 'Studio botanical rendering of a coral camellia with green leaves',
  },
  {
    id: 'lotus',
    name: 'Lotus',
    meaning: 'Resilience & balance',
    description: 'A water flower that rises above the surface into a composed form.',
    categories: ['New beginnings', 'Peaceful moments'],
    image: '/images/flowers/lotus.webp',
    imageAlt: 'Studio botanical rendering of a pink lotus with a round leaf',
  },
];

export const wrappingOptions = [
  { id: 'kraft', label: 'Market kraft', theme: 'warm' },
  { id: 'silk', label: 'Cloud paper', theme: 'cloud' },
  { id: 'lace', label: 'Garden print', theme: 'blue' },
  { id: 'midnight', label: 'Evening blue', theme: 'night' },
] as const;

export const cardThemes = ['elegant', 'vintage', 'midnight', 'botanical'] as const;

export type CardTheme = (typeof cardThemes)[number];
export type Wrapping = (typeof wrappingOptions)[number]['id'];

export function getFlower(id: string): Flower | undefined {
  return flowers.find((flower) => flower.id === id);
}
