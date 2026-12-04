'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Flower2 } from 'lucide-react';
import { BouquetArt } from '@/components/bouquet-art';
import { ActionButton } from '@/components/ui/action-button';
import { flowers, type Flower } from '@/lib/botanical';
import type { BouquetPayload } from '@/lib/bouquet-schema';
import { downloadKeepsake } from '@/lib/poster';
import { LetterCopy } from '@/components/studio/letter-copy';

type OpenExperienceProps = {
  payload: BouquetPayload | null;
};

export function OpenExperience({ payload }: OpenExperienceProps) {
  const reducedMotion = useReducedMotion();
  const [isUnwrapped, setIsUnwrapped] = useState(false);
  const [inspectedFlower, setInspectedFlower] = useState<Flower | null>(null);
  const [isPreparingPoster, setIsPreparingPoster] = useState(false);
  const [posterError, setPosterError] = useState('');

  const flowerCounts = useMemo(
    () => Object.fromEntries(
      flowers.map((flower) => [
        flower.id,
        payload?.flowers.find((selection) => selection.id === flower.id)?.count || 0,
      ]),
    ),
    [payload],
  );

  if (!payload) {
    return (
      <main className="recovery-page">
        <div className="recovery-illustration" aria-hidden="true">
          <Flower2 size={54} strokeWidth={1.2} />
        </div>
        <span className="eyebrow">A NOTE FROM THE GARDEN</span>
        <h1>This arrangement<br />could not be opened.</h1>
        <p>The link may be incomplete. You can create a new arrangement from the flower studio.</p>
        <Link href="/#studio" className="button button-primary">
          Open the flower studio <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </main>
    );
  }

  const validPayload = payload;
  const recipientName = payload.card.recipient || 'you';

  async function savePoster() {
    setPosterError('');
    setIsPreparingPoster(true);

    try {
      const wasDownloaded = await downloadKeepsake(validPayload);
      if (!wasDownloaded) {
        setPosterError('The keepsake could not be prepared. Try again in a moment.');
      }
    } catch {
      setPosterError('The keepsake could not be prepared. Try again in a moment.');
    } finally {
      setIsPreparingPoster(false);
    }
  }

  return (
    <main className="recipient-page">
      <header className="recipient-header">
        <Link href="/" className="recipient-brand">EternalBloom</Link>
        <span>AN ARRANGEMENT FOR {recipientName.toUpperCase()}</span>
      </header>

      <section className="recipient-content" aria-live="polite">
        <span className="eyebrow">A LITTLE GARDEN, MADE TO LAST</span>
        <motion.h1
          key={isUnwrapped ? 'opened-title' : 'sealed-title'}
          initial={{ opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
        >
          {isUnwrapped ? 'Flowers that keep on blooming.' : 'Someone sent you flowers.'}
        </motion.h1>
        <p className="recipient-intro">
          {isUnwrapped
            ? 'Tap any flower to see the meaning behind it.'
            : 'Open the wrapping to see the arrangement and note.'}
        </p>

        <div className={`recipient-bouquet-stage ${isUnwrapped ? 'is-unwrapped' : ''}`}>
          <BouquetArt
            counts={flowerCounts}
            wrapping={payload.wrapping}
            seed={payload.seed}
            greenerySeed={payload.greenerySeed ?? 17}
            revealed={isUnwrapped}
            inspect={isUnwrapped ? setInspectedFlower : undefined}
            className="recipient-bouquet-art"
          />

          {!isUnwrapped && (
            <button
              type="button"
              className="unwrap-button"
              onClick={() => setIsUnwrapped(true)}
            >
              Open the arrangement <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        {isUnwrapped && (
          <motion.article
            className={`recipient-note-card ${payload.card.theme}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.25, duration: reducedMotion ? 0 : 0.45 }}
          >
            <LetterCopy
              recipient={payload.card.recipient}
              sender={payload.card.sender}
              message={payload.card.message}
            />
          </motion.article>
        )}

        {isUnwrapped && (
          <div className="recipient-actions">
            <ActionButton onClick={savePoster} disabled={isPreparingPoster} icon={<ArrowDown size={15} />}>
              {isPreparingPoster ? 'Preparing…' : 'Save keepsake'}
            </ActionButton>
            <Link href="/#studio" className="button button-secondary">
              Create an arrangement <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}

        {posterError && <p className="poster-error" role="alert">{posterError}</p>}
      </section>

      {inspectedFlower && (
        <motion.aside
          className="botanical-receipt"
          role="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          <button
            type="button"
            className="receipt-close"
            aria-label="Close flower meaning"
            onClick={() => setInspectedFlower(null)}
          >
            ×
          </button>
          <Image src={inspectedFlower.image} alt="" width={62} height={62} />
          <div>
            <span className="eyebrow">BOTANICAL MEANING</span>
            <strong>{flowerCounts[inspectedFlower.id]} × {inspectedFlower.name}</strong>
            <p>{inspectedFlower.meaning}</p>
            <small>{inspectedFlower.description}</small>
          </div>
        </motion.aside>
      )}
    </main>
  );
}
