type LetterCopyProps = {
  recipient: string;
  sender: string;
  message: string;
};

/** Shared fixed greeting and sign-off used for review and recipient cards. */
export function LetterCopy({ recipient, sender, message }: LetterCopyProps) {
  return (
    <div className="letter-copy">
      <p className="letter-greeting">Dear {recipient.trim() || 'you'},</p>
      <p className="letter-message">{message || '\u00a0'}</p>
      <div className="letter-signoff">
        <span>Sincerely,</span>
        {sender.trim() && <strong>{sender}</strong>}
      </div>
    </div>
  );
}
