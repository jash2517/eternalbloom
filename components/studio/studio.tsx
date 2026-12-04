'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Leaf, RotateCcw, Shuffle } from 'lucide-react';
import { BouquetArt } from '@/components/bouquet-art';
import { ActionButton } from '@/components/ui/action-button';
import { flowers, wrappingOptions, type CardTheme, type Wrapping } from '@/lib/botanical';
import { encodeBouquet } from '@/lib/bouquet-codec';
import type { BouquetPayload } from '@/lib/bouquet-schema';
import { CardComposer } from './card-composer';
import { DeliveryStep } from './delivery-step';
import { FlowerPicker } from './flower-picker';
import { ShareDialog } from './share-dialog';

const createEmptySelection = () =>
  Object.fromEntries(flowers.map((flower) => [flower.id, 0]));

const stepNames = ['Flowers', 'Card', 'Share'] as const;
const makeRandomSeed = () => Math.floor(Math.random() * 2_000_000_000);

export function Studio() {
  const reducedMotion = useReducedMotion();
  const [flowerCounts, setFlowerCounts] = useState<Record<string, number>>(createEmptySelection);
  const [wrapping, setWrapping] = useState<Wrapping>('silk');
  const [cardTheme, setCardTheme] = useState<CardTheme>('elegant');
  const [step, setStep] = useState(1);
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [arrangementSeed, setArrangementSeed] = useState(42);
  const [greenerySeed, setGreenerySeed] = useState(17);
  const [shareUrl, setShareUrl] = useState('');
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const totalStems = Object.values(flowerCounts).reduce((sum, count) => sum + count, 0);
  const chosenFlowers = flowers.filter((flower) => flowerCounts[flower.id] > 0);

  const bouquetPayload = useMemo<BouquetPayload>(() => ({
    version: 1,
    wrapping,
    flowers: flowers
      .filter((flower) => flowerCounts[flower.id] > 0)
      .map((flower) => ({ id: flower.id, count: flowerCounts[flower.id] })),
    card: {
      recipient: recipient.trim(),
      sender: sender.trim(),
      message: message.trim(),
      theme: cardTheme,
      date: new Date().toISOString().slice(0, 10),
    },
    seed: arrangementSeed,
    greenerySeed,
  }), [arrangementSeed, cardTheme, flowerCounts, greenerySeed, message, recipient, sender, wrapping]);

  function updateFlowerCount(flowerId: string, change: number) {
    setFlowerCounts((currentCounts) => {
      const currentTotal = Object.values(currentCounts).reduce((sum, count) => sum + count, 0);
      if (change > 0 && currentTotal >= 24) return currentCounts;

      const updatedCount = Math.max(0, Math.min(24, (currentCounts[flowerId] || 0) + change));
      return { ...currentCounts, [flowerId]: updatedCount };
    });

    const flower = flowers.find((item) => item.id === flowerId);
    if (!flower) return;

    const verb = change > 0 ? 'Added one' : 'Removed one';
    window.setTimeout(() => {
      const status = document.getElementById('studio-announcement');
      if (status) status.textContent = `${verb} ${flower.name}.`;
    }, 0);
  }

  function resetArrangement() {
    setFlowerCounts(createEmptySelection());
    setWrapping('silk');
    setArrangementSeed(42);
    setGreenerySeed(17);
    setStep(1);
    setRecipient('');
    setSender('');
    setMessage('');
    setErrorMessage('');
  }

  function createShareLink() {
    setErrorMessage('');

    try {
      const encodedPayload = encodeBouquet(bouquetPayload);
      if (encodedPayload.length > 1800) {
        setErrorMessage('The message makes this link too long. Shorten the note and try again.');
        return;
      }

      const sharePath = `/open?b=${encodedPayload}`;
      setShareUrl(`${window.location.origin}${sharePath}`);
      setCopyState('idle');
      setShareDialogOpen(true);
    } catch {
      setErrorMessage('The arrangement could not be prepared. Check your flower selection and try again.');
    }
  }

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2400);
    } catch {
      setCopyState('manual');
    }
  }

  async function shareFromDevice() {
    if (!navigator.share) {
      await copyShareLink();
      return;
    }

    try {
      await navigator.share({
        title: 'A flower arrangement for you',
        text: 'I made an arrangement for you.',
        url: shareUrl,
      });
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        setCopyState('manual');
      }
    }
  }

  function changeStep(nextStep: number) {
    if (nextStep > 1 && totalStems === 0) {
      setErrorMessage('Choose at least one flower before continuing.');
      return;
    }

    setErrorMessage('');
    setStep(Math.max(1, Math.min(3, nextStep)));
  }

  const currentWrapping = wrappingOptions.find((option) => option.id === wrapping);

  return (
    <section className="studio-section" id="studio" aria-labelledby="studio-title">
      <div className="studio-section-header">
        <div>
          <span className="eyebrow">YOUR ARRANGEMENT STUDIO</span>
          <h2 id="studio-title">Gather a little <span>garden.</span></h2>
          <p>Choose the flowers, add a card, and share your arrangement.</p>
        </div>

        <ol className="studio-step-progress" aria-label="Arrangement steps">
          {stepNames.map((stepName, index) => {
            const itemStep = index + 1;
            const isComplete = itemStep < step;
            const isCurrent = itemStep === step;

            return (
              <li key={stepName} className={`${isCurrent ? 'is-current' : ''} ${isComplete ? 'is-complete' : ''}`}>
                <button
                  type="button"
                  onClick={() => changeStep(itemStep)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Step ${itemStep}: ${stepName}`}
                  disabled={itemStep > step && totalStems === 0}
                >
                  <span className="progress-number">{isComplete ? <Check size={13} /> : `0${itemStep}`}</span>
                  {stepName}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="studio-layout">
        <div className="studio-editor">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
            >
              {step === 1 && (
                <>
                  <FlowerPicker counts={flowerCounts} total={totalStems} onChange={updateFlowerCount} />

                  <div className="wrapping-picker">
                    <div className="wrapping-picker-title">
                      <span className="overline">PAPER & FINISH</span>
                      <h4>Choose your wrapping</h4>
                    </div>
                    <div className="wrapping-options" role="group" aria-label="Wrapping style">
                      {wrappingOptions.map((option) => (
                        <button
                          type="button"
                          key={option.id}
                          className={`wrapping-option ${option.theme} ${wrapping === option.id ? 'is-selected' : ''}`}
                          aria-pressed={wrapping === option.id}
                          onClick={() => setWrapping(option.id)}
                        >
                          <span className="wrapping-swatch" aria-hidden="true" />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <CardComposer
                  recipient={recipient}
                  sender={sender}
                  message={message}
                  theme={cardTheme}
                  firstFlower={chosenFlowers[0]?.id}
                  onRecipient={setRecipient}
                  onSender={setSender}
                  onMessage={setMessage}
                  onTheme={setCardTheme}
                />
              )}

              {step === 3 && (
                <DeliveryStep
                  counts={flowerCounts}
                  wrapping={wrapping}
                  recipient={recipient}
                  sender={sender}
                  message={message}
                  seed={arrangementSeed}
                  greenerySeed={greenerySeed}
                  theme={cardTheme}
                />
              )}
            </motion.div>
          </AnimatePresence>

          <p id="studio-announcement" className="visually-hidden" aria-live="polite" />
          {errorMessage && <p className="studio-error" role="alert">{errorMessage}</p>}

          <div className="studio-navigation">
            {step > 1 ? (
              <ActionButton tone="light" onClick={() => changeStep(step - 1)} icon={<ArrowLeft size={16} />}>
                Back
              </ActionButton>
            ) : (
              <span className="stem-limit-note">Up to 24 stems in one arrangement</span>
            )}

            {step < 3 ? (
              <ActionButton
                onClick={() => changeStep(step + 1)}
                disabled={step === 1 && totalStems === 0}
                icon={<ArrowRight size={16} />}
              >
                {step === 1 ? 'Continue to card' : 'Review arrangement'}
              </ActionButton>
            ) : (
              <ActionButton onClick={createShareLink} icon={<ArrowRight size={16} />}>
                Create share link
              </ActionButton>
            )}
          </div>
        </div>

        <aside className="arrangement-preview" aria-label="Live arrangement preview">
          <div className="preview-topline">
            <span className="overline">LIVE ARRANGEMENT</span>
            <div className="preview-tools">
              <button
                type="button"
                aria-label="Try a new flower arrangement"
                onClick={() => setArrangementSeed(makeRandomSeed())}
              >
                <Shuffle size={15} />
                Try a new arrangement
              </button>
              <button
                type="button"
                aria-label="Change the greenery and stem positions"
                onClick={() => setGreenerySeed(makeRandomSeed())}
              >
                <Leaf size={15} />
                Change greenery
              </button>
              <button type="button" aria-label="Reset arrangement" onClick={resetArrangement}>
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className={`preview-canvas wrap-${currentWrapping?.theme || 'cloud'}`}>
            {totalStems > 0 ? (
              <BouquetArt
                counts={flowerCounts}
                wrapping={wrapping}
                seed={arrangementSeed}
                greenerySeed={greenerySeed}
                className="studio-bouquet-art"
              />
            ) : (
              <div className="preview-empty-state">
                <Image
                  src="/images/flowers/rose.webp"
                  alt=""
                  width={76}
                  height={76}
                  className="empty-state-flower"
                />
                <p>Your arrangement will take shape here.</p>
                <span>Choose a flower to begin.</span>
              </div>
            )}
          </div>

          <div className="preview-summary">
            <div>
              <strong>{totalStems}</strong>
              <span>{totalStems === 1 ? 'stem selected' : 'stems selected'}</span>
            </div>
            <div className="preview-wrap-summary">
              <span className="preview-live-dot" />
              {currentWrapping?.label}
            </div>
          </div>
          <p className="preview-caption">Both the flower layout and greenery stay the same when the link is opened.</p>
        </aside>
      </div>

      <ShareDialog
        open={shareDialogOpen}
        shareUrl={shareUrl}
        recipientName={recipient.trim()}
        copyState={copyState}
        onClose={() => setShareDialogOpen(false)}
        onCopy={copyShareLink}
        onShare={shareFromDevice}
      />
    </section>
  );
}
