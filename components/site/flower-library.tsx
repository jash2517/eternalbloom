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
        <div className="library-heading-row">
          <h2 id="flowers-title">Eight flowers. Many meanings.</h2>
          <a className="text-link" href="#studio">
            Find your flowers <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <label className="flower-search">
          <Search size={16} aria-hidden="true" />
          <span className="visually-hidden">Search flower names and meanings</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search flowers or meanings"
          />
        </label>
      </div>

      <div className="flower-library-list" aria-live="polite">
        {visibleFlowers.map((flower) => (
          <article className="flower-library-item" key={flower.id}>
            <div className="library-flower-image">
              <BotanicalFlower flower={flower} sizes="(max-width: 600px) 42vw, 240px" />
            </div>
            <div className="library-flower-copy">
              <h3>{flower.name}</h3>
              <span>{flower.meaning}</span>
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
