'use client';

import { Check } from 'lucide-react';
import { BouquetArt } from '@/components/bouquet-art';
import { flowers } from '@/lib/botanical';
import type { CardTheme } from '@/lib/botanical';
import { LetterCopy } from './letter-copy';

type DeliveryStepProps = {
  counts: Record<string, number>;
  wrapping: string;
  recipient: string;
  sender: string;
  message: string;
  seed: number;
  greenerySeed: number;
  theme: CardTheme;
};

export function DeliveryStep({
  counts,
  wrapping,
  recipient,
  sender,
  message,
  seed,
  greenerySeed,
  theme,
}: DeliveryStepProps) {
  const flowerVarietyCount = flowers.filter((flower) => counts[flower.id] > 0).length;

  return (
    <div className="delivery-step">
      <div className="step-heading">
        <div>
          <span className="overline">STEP 03 / SHARE</span>
          <h3>Ready to send</h3>
          <p>Review the arrangement before creating its share link.</p>
        </div>
      </div>

      <div className="delivery-review">
        <div className="delivery-bouquet">
          <BouquetArt counts={counts} wrapping={wrapping} seed={seed} greenerySeed={greenerySeed} />
        </div>

        <div className="delivery-details">
          <span className="overline">ARRANGEMENT PREVIEW</span>
          <h4>{flowerVarietyCount} flower {flowerVarietyCount === 1 ? 'variety' : 'varieties'}</h4>
          <div className={`delivery-letter ${theme}`}>
            <LetterCopy recipient={recipient} sender={sender} message={message} />
          </div>
        </div>
      </div>

      <ul className="delivery-points">
        <li><Check size={15} aria-hidden="true" /> No account needed</li>
        <li><Check size={15} aria-hidden="true" /> Opens on phones and computers</li>
        <li><Check size={15} aria-hidden="true" /> Includes a saveable poster</li>
      </ul>
    </div>
  );
}
