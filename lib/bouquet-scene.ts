import { flowers, type Flower, type Wrapping } from './botanical';
import { flowerPosition, seededUnit, type FlowerPosition } from './bouquet-layout';

export const BOUQUET_SCENE = {
  width: 1000,
  height: 900,
  paper: {
    source: '/images/decorative/cloud-paper-wrap.webp',
    x: 170,
    y: 165,
    width: 660,
    height: 660 * 1312 / 1199,
  },
} as const;

/** Registered crop of the real paper artwork, shared with the canvas clip path. */
export const PAPER_FRONT_EDGE = [
  [0, 0.2], [0.15, 0.34], [0.5, 0.5], [0.85, 0.34],
  [1, 0.2], [1, 1], [0, 1],
] as const;

export const PAPER_FRONT_CLIP = `polygon(${PAPER_FRONT_EDGE
  .map(([x, y]) => `${x * 100}% ${y * 100}%`).join(', ')})`;

export const WRAP_FILTERS: Record<Wrapping, string> = {
  kraft: 'sepia(0.5) saturate(0.72) brightness(0.89)',
  silk: 'saturate(0.55) brightness(1.04)',
  lace: 'saturate(0.86)',
  midnight: 'sepia(0.3) hue-rotate(165deg) saturate(0.65) brightness(0.6)',
};

export function wrappingFilter(wrapping: string): string {
  return WRAP_FILTERS[wrapping as Wrapping] ?? WRAP_FILTERS.silk;
}

export type BloomDepth = 'back' | 'middle' | 'front';

export const DEPTH_STYLES = {
  back: { brightness: 0.91, contrast: 0.97, shadowY: 8, shadowBlur: 14, shadowAlpha: 0.14, z: -8 },
  middle: { brightness: 0.97, contrast: 1, shadowY: 12, shadowBlur: 18, shadowAlpha: 0.18, z: 0 },
  front: { brightness: 1.03, contrast: 1, shadowY: 16, shadowBlur: 24, shadowAlpha: 0.22, z: 8 },
} as const;

export type BouquetStem = {
  key: string;
  flower: Flower;
  position: FlowerPosition;
  plane: BloomDepth;
  width: number;
  height: number;
};

/** Canonical enumeration makes payload entry order irrelevant to the rendering. */
export function buildBouquetScene(
  counts: Record<string, number>,
  arrangementSeed = 42,
  greenerySeed = 17,
): BouquetStem[] {
  const selected = flowers.flatMap((flower) =>
    Array.from({ length: Math.max(0, Math.min(24, counts[flower.id] || 0)) }, (_, index) => ({
      key: `${flower.id}-${index}`,
      flower,
    })),
  ).slice(0, 24);

  const arranged = selected
    .map((stem, index) => ({ ...stem, order: seededUnit(arrangementSeed, index, 7) }))
    .sort((left, right) => left.order - right.order);

  return arranged.map((stem, index) => {
    const position = flowerPosition(index, selected.length, arrangementSeed, greenerySeed);
    const plane: BloomDepth = position.depth < 20 ? 'back' : position.depth < 30 ? 'middle' : 'front';
    const width = selected.length === 1 ? 360 : 300 + seededUnit(arrangementSeed, index, 8) * 35;

    return {
      key: stem.key,
      flower: stem.flower,
      position,
      plane,
      width,
      height: width * 1.5,
    };
  }).sort((left, right) => left.position.depth - right.position.depth);
}
