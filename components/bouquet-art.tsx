'use client';

import Image from 'next/image';
import { flowers, type Flower } from '@/lib/botanical';
import { flowerPosition } from '@/lib/bouquet-layout';
import { BotanicalFlower } from './botanical-flower';

type BouquetArtProps = {
  counts: Record<string, number>;
  wrapping: string;
  seed?: number;
  greenerySeed?: number;
  inspect?: (flower: Flower) => void;
  revealed?: boolean;
  className?: string;
};

export function BouquetArt({
  counts,
  wrapping,
  seed = 42,
  greenerySeed = 17,
  inspect,
  revealed = false,
  className = '',
}: BouquetArtProps) {
  const stems = flowers.flatMap((flower) =>
    Array.from({ length: counts[flower.id] || 0 }, () => flower),
  );

  return (
    <div
      className={`bouquet-art ${revealed ? 'is-revealed' : ''} ${className}`}
      aria-label={`A bouquet with ${stems.length} flower stems`}
    >
      <Image
        src="/images/decorative/cloud-paper-wrap.webp"
        alt=""
        width={896}
        height={1024}
        className={`bouquet-wrapper wrap-${wrapping}`}
        aria-hidden="true"
        draggable={false}
      />

      <div className="bouquet-stems">
        {stems.map((flower, index) => {
          const position = flowerPosition(index, stems.length, seed, greenerySeed);
          const style = {
            left: `${position.x}%`,
            top: `${position.y}%`,
            zIndex: position.depth,
            transform: `translate(-50%, -50%) rotate(${position.rotation}deg)`,
            animationDelay: `${index * 70}ms`,
          };

          if (!inspect) {
            return (
              <span
                key={`${flower.id}-${index}`}
                className="bouquet-bloom decorative-bloom"
                style={style}
              >
                <BotanicalFlower flower={flower} sizes="180px" />
              </span>
            );
          }

          return (
            <button
              key={`${flower.id}-${index}`}
              type="button"
              className="bouquet-bloom inspectable-bloom"
              style={style}
              onClick={() => inspect(flower)}
              aria-label={`Inspect ${flower.name}. Meaning: ${flower.meaning}.`}
            >
              <BotanicalFlower flower={flower} sizes="180px" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
