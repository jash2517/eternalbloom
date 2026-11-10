export type FlowerPosition = { x: number; y: number; rotation: number; depth: number };

function seededUnit(seed: number, index: number, salt: number): number {
  const value = Math.sin(seed * 12.9898 + index * 78.233 + salt * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

/** A broad fan keeps individual flower heads visible across the preview. */
export function flowerPosition(
  index: number,
  total: number,
  arrangementSeed = 42,
  greenerySeed = 17,
): FlowerPosition {
  if (total <= 1) {
    return { x: 50, y: 44, rotation: 0, depth: 30 };
  }

  const progress = index / (total - 1);
  const fanAngle = (progress - 0.5) * 2;
  const spread = Math.min(46, 34 + total * 0.42);
  const arrangementJitter = seededUnit(arrangementSeed, index, 1) * 2 - 1;
  const foliageJitterX = seededUnit(greenerySeed, index, 2) * 2 - 1;
  const foliageJitterY = seededUnit(greenerySeed, index, 3) * 2 - 1;
  const foliageRotation = seededUnit(greenerySeed, index, 4) * 2 - 1;
  const arch = Math.sin(progress * Math.PI);

  return {
    x: Math.max(
      25,
      Math.min(75, 50 + fanAngle * spread * 0.5 + arrangementJitter * 1.4 + foliageJitterX * 2),
    ),
    y: 46 - arch * 5 + arrangementJitter * 1.2 + foliageJitterY * 2,
    rotation: fanAngle * 27 + arrangementJitter * 4 + foliageRotation * 7,
    depth: 20 + Math.round(arch * 10) + Math.floor(seededUnit(greenerySeed, index, 5) * 5),
  };
}
