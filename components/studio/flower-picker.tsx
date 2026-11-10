'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { BotanicalFlower } from '@/components/botanical-flower';
import { flowers, type FlowerCategory } from '@/lib/botanical';

const categories: FlowerCategory[] = [
  'All flowers',
  'Everyday',
  'Celebration',
  'New beginnings',
  'Appreciation',
  'Peaceful moments',
];

type FlowerPickerProps = {
  counts: Record<string, number>;
  total: number;
  onChange: (flowerId: string, amount: number) => void;
};

export function FlowerPicker({ counts, total, onChange }: FlowerPickerProps) {
  const [activeCategory, setActiveCategory] = useState<FlowerCategory>('All flowers');

  const visibleFlowers = flowers.filter((flower) =>
    activeCategory === 'All flowers' || flower.categories.includes(activeCategory),
  );

  return (
    <div className="flower-picker">
      <div className="step-heading">
        <div>
          <span className="overline">STEP 01 / SELECT FLOWERS</span>
          <h3>Choose your blooms</h3>
          <p>Browse the collection, set stem counts, and explore each flower’s meaning.</p>
        </div>
        <div className="stem-total" aria-live="polite">
          <strong>{total}</strong>
          <span>{total === 1 ? 'stem' : 'stems'}</span>
        </div>
      </div>

      <div className="category-filter" aria-label="Filter flowers by occasion">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            className={activeCategory === category ? 'is-active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flower-picker-list">
        {visibleFlowers.map((flower) => {
          const count = counts[flower.id] || 0;
          const isSelected = count > 0;

          return (
            <article className={`flower-picker-row ${isSelected ? 'is-selected' : ''}`} key={flower.id}>
              <div className="picker-flower-art">
                <BotanicalFlower flower={flower} sizes="(max-width: 700px) 96px, 132px" />
                {isSelected && (
                  <span className="flower-count-badge" aria-label={`${count} selected`}>
                    {count}
                  </span>
                )}
              </div>

              <div className="picker-flower-description">
                <h4>{flower.name}</h4>
                <span>{flower.meaning}</span>
                <p>{flower.description}</p>
              </div>

              <div className="quantity-control" aria-label={`${flower.name} quantity`}>
                <button
                  type="button"
                  onClick={() => onChange(flower.id, -1)}
                  disabled={count === 0}
                  aria-label={`Remove one ${flower.name}`}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <output aria-label={`${count} ${flower.name} stems`}>{count}</output>
                <button
                  type="button"
                  onClick={() => onChange(flower.id, 1)}
                  disabled={total >= 24}
                  aria-label={`Add one ${flower.name}`}
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="selected-flowers" aria-live="polite">
        <div className="selected-flowers-heading">
          <span className="overline">IN YOUR BOUQUET</span>
          <span>{total} {total === 1 ? 'stem' : 'stems'}</span>
        </div>

        {total > 0 ? (
          <ul className="selected-flower-list" aria-label="Selected flowers and quantities">
            {flowers
              .filter((flower) => counts[flower.id] > 0)
              .map((flower) => (
                <li key={flower.id}>
                  <button
                    type="button"
                    onClick={() => onChange(flower.id, -1)}
                    aria-label={`Remove one ${flower.name} from the bouquet`}
                    title={`Remove one ${flower.name}`}
                  >
                    <span>{flower.name}</span>
                    <span aria-hidden="true">× {counts[flower.id]}</span>
                  </button>
                </li>
              ))}
          </ul>
        ) : (
          <p className="selected-flowers-empty">Your selected blooms will appear here.</p>
        )}
      </div>
    </div>
  );
}
