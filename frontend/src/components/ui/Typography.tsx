import type { ReactNode } from 'react';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="tp-eyebrow">{children}</p>;
}

export function Heading({ as: Tag = 'h1', children, className = '' }: {
  as?: 'h1' | 'h2' | 'h3';
  children: ReactNode;
  className?: string;
}) {
  return <Tag className={`tp-heading tp-heading--${Tag} ${className}`}>{children}</Tag>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="tp-lead">{children}</p>;
}
