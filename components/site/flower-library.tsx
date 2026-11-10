'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BotanicalFlower } from '@/components/botanical-flower';
import { flowers } from '@/lib/botanical';

export function FlowerLibrary() {
  const [query, setQuery] = useState('');
  const visibleFlowers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return flowers;

    return flowers.filter((flower) =>
      [flower.name, flower.meaning, flower.description, ...flower.categories]
        .join(' ')
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <section className="flower-library-section" id="flowers" aria-labelledby="flowers-title">
      <div className="library-intro">
        <span className="eyebrow">THE LANGUAGE OF FLOWERS</span>
        <h2 id="flowers-title">Meet the <span>flowers</span></h2>
        <p>Explore the blooms in the collection and the ideas they have carried over time.</p>
        <label className="flower-search">
          <Search size={16} aria-hidden="true" />
          <span className="visually-hidden">Search flower names and meanings</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search flowers or meanings"
          />
        </label>
        <a className="text-link" href="#studio">
          Browse the flower library <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="flower-library-list" aria-live="polite">
        {visibleFlowers.map((flower) => (
          <article className="flower-library-item" key={flower.id}>
            <div className="library-flower-image">
              <BotanicalFlower flower={flower} sizes="(max-width: 700px) 130px, 180px" />
            </div>
            <div className="library-flower-copy">
              <span>{flower.meaning}</span>
              <h3>{flower.name}</h3>
              <p>{flower.description}</p>
            </div>
          </article>
        ))}
        {visibleFlowers.length === 0 && (
          <p className="flower-search-empty" role="status">
            No flowers match that search. Try a flower name or another meaning.
          </p>
        )}
      </div>
    </section>
  );
}
