import Image from 'next/image';
import type { Flower } from '@/lib/botanical';

type BotanicalFlowerProps = {
  flower: Flower;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function BotanicalFlower({
  flower,
  className = '',
  sizes = '(max-width: 640px) 140px, 220px',
  priority = false,
}: BotanicalFlowerProps) {
  return (
    <Image
      src={flower.image}
      alt={flower.imageAlt}
      width={443}
      height={443}
      sizes={sizes}
      priority={priority}
      className={`botanical-flower ${className}`}
      draggable={false}
    />
  );
}
