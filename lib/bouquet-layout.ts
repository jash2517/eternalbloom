export type FlowerPosition = {
  x: number;
  y: number;
  rotation: number;
  depth: number;
};

export function seededUnit(seed: number, index: number, salt: number): number {
  const value = Math.sin(seed * 12.9898 + index * 78.233 + salt * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

/** Percent coordinates in the shared 1000 × 900 bouquet scene. */
export function flowerPosition(
  index: number,
  total: number,
  arrangementSeed = 42,
  greenerySeed = 17,
): FlowerPosition {
  if (total <= 1) {
    return { x: 50, y: 43, rotation: 0, depth: 30 };
  }

  const progress = index / (total - 1);
  const fan = (progress - 0.5) * 2;
  const arrangementJitter = seededUnit(arrangementSeed, index, 1) * 2 - 1;
  const greeneryJitter = seededUnit(greenerySeed, index, 2) * 2 - 1;
  const rotation = fan * 40 + arrangementJitter * 5 + greeneryJitter * 3;
  const radians = rotation * Math.PI / 180;
  const front = Math.abs(fan) < 0.42;
  const reach = 215 + seededUnit(arrangementSeed, index, 3) * 48;

  return {
    // A common gathering point keeps the stems inside the paper cone.
    x: (500 + Math.sin(radians) * reach + greeneryJitter * 12) / 10,
    y: (625 - Math.cos(radians) * reach + (front ? 20 : 0)) / 9,
    rotation,
    depth: front ? 30 : Math.abs(fan) < 0.78 ? 20 : 10,
  };
}
