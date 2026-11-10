'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Send, X } from 'lucide-react';
import { ActionButton } from '@/components/ui/action-button';

type ShareDialogProps = {
  open: boolean;
  shareUrl: string;
  recipientName: string;
  copyState: 'idle' | 'copied' | 'manual';
  onClose: () => void;
  onCopy: () => void;
  onShare: () => void;
};

export function ShareDialog({ open, shareUrl, recipientName, copyState, onClose, onCopy, onShare }: ShareDialogProps) {
  const urlInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    urlInput.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="share-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-dialog-title"
            className="share-dialog"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <button type="button" className="share-dialog-close" onClick={onClose} aria-label="Close sharing dialog">
              <X size={18} aria-hidden="true" />
            </button>

            <span className="overline">YOUR ARRANGEMENT IS READY</span>
            <h3 id="share-dialog-title">Send it to {recipientName || 'someone'}.</h3>
            <p className="share-dialog-description">
              Copy this link or share it from your device. The flowers and note open together.
            </p>

            <div className="share-link-field">
              <label className="visually-hidden" htmlFor="share-url">Arrangement link</label>
              <input
                ref={urlInput}
                id="share-url"
                value={shareUrl}
                readOnly
                onFocus={(event) => event.currentTarget.select()}
              />
              <button type="button" onClick={onCopy} aria-label="Copy arrangement link">
                {copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            {copyState === 'copied' && <p className="share-status" role="status">Link copied to clipboard.</p>}
            {copyState === 'manual' && <p className="share-status" role="status">Select the link above and copy it to share.</p>}

            <ActionButton className="share-native-button" onClick={onShare} icon={<Send size={15} />}>
              Share the arrangement
            </ActionButton>

            <a
              className="whatsapp-share-link"
              href={`https://wa.me/?text=${encodeURIComponent(`I made a flower arrangement for you: ${shareUrl}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Send with WhatsApp <ArrowRight size={14} aria-hidden="true" />
            </a>

            <small className="share-dialog-note">No account or delivery address required.</small>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
