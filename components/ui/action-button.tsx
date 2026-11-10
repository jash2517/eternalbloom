import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'dark' | 'light';
  icon?: ReactNode;
};

export function ActionButton({
  tone = 'dark',
  icon,
  className = '',
  children,
  type = 'button',
  ...buttonProps
}: ActionButtonProps) {
  const toneClassName = tone === 'light' ? 'button-secondary' : 'button-primary';

  return (
    <button
      type={type}
      className={`button ${toneClassName} ${className}`.trim()}
      {...buttonProps}
    >
      <span>{children}</span>
      {icon}
    </button>
  );
}
