'use client';

import { cardThemes, flowers, type CardTheme } from '@/lib/botanical';
import { BotanicalFlower } from '@/components/botanical-flower';

type CardComposerProps = {
  recipient: string;
  sender: string;
  message: string;
  theme: CardTheme;
  firstFlower?: string;
  onRecipient: (value: string) => void;
  onSender: (value: string) => void;
  onMessage: (value: string) => void;
  onTheme: (value: CardTheme) => void;
};

const themeNames: Record<CardTheme, string> = {
  elegant: 'Elegant',
  vintage: 'Vintage',
  midnight: 'Midnight',
  botanical: 'Botanical',
};

export function CardComposer({
  recipient,
  sender,
  message,
  theme,
  firstFlower,
  onRecipient,
  onSender,
  onMessage,
  onTheme,
}: CardComposerProps) {
  const suggestedFlower = flowers.find((flower) => flower.id === firstFlower);

  return (
    <div className="card-composer">
      <div className="step-heading">
        <div>
          <span className="overline">STEP 02 / ADD A NOTE</span>
          <h3>Make it yours</h3>
          <p>Write your own note. The example in the message field is only a placeholder.</p>
        </div>
      </div>

      <fieldset className="card-theme-picker">
        <legend>Card style</legend>
        {cardThemes.map((themeName) => (
          <button
            type="button"
            key={themeName}
            aria-pressed={theme === themeName}
            className={`card-theme-option ${themeName} ${theme === themeName ? 'is-active' : ''}`}
            onClick={() => onTheme(themeName)}
          >
            <span className="theme-swatch" aria-hidden="true" />
            {themeNames[themeName]}
          </button>
        ))}
      </fieldset>

      <div className="card-composer-grid">
        <div className={`stationery-card ${theme}`}>
          <div className="stationery-greeting">
            <span>Dear</span>
            <label className="visually-hidden" htmlFor="recipient-name">Recipient name</label>
            <input
              id="recipient-name"
              name="recipient"
              value={recipient}
              onChange={(event) => onRecipient(event.target.value)}
              maxLength={40}
              placeholder="Beloved"
              aria-describedby="recipient-name-hint"
            />
            <span>,</span>
            <span id="recipient-name-hint" className="visually-hidden">The fixed greeting is Dear.</span>
          </div>

          <label className="visually-hidden" htmlFor="card-message">Your message</label>
          <textarea
            data-lenis-prevent
            id="card-message"
            name="message"
            value={message}
            onChange={(event) => onMessage(event.target.value)}
            maxLength={400}
            placeholder="I have so much to tell you, but only this much space on this card! Still, you must know…"
          />

          <div className="stationery-signoff">
            <span>Sincerely,</span>
            <label className="visually-hidden" htmlFor="sender-name">Your name</label>
            <input
              id="sender-name"
              name="sender"
              value={sender}
              onChange={(event) => onSender(event.target.value)}
              maxLength={40}
              placeholder="Secret Admirer"
            />
          </div>
          <div className="stationery-card-footer" aria-live="polite">{message.length} / 400</div>
        </div>

        <aside className="card-flower-note">
          {suggestedFlower && <BotanicalFlower flower={suggestedFlower} sizes="120px" />}
          <span className="overline">FLOWER NOTE</span>
          <h4>{suggestedFlower?.name || 'Your arrangement'}</h4>
          <p>{suggestedFlower?.meaning || 'The flowers you choose will appear here.'}</p>
        </aside>
      </div>
    </div>
  );
}
