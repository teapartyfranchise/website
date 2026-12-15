import type { ComponentPropsWithoutRef } from 'react';

export function Card({ className = '', children, ...props }: ComponentPropsWithoutRef<'article'>) {
  return <article className={`tp-card ${className}`} {...props}>{children}</article>;
}
