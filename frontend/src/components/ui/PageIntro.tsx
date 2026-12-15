import type { ReactNode } from 'react';
import { Eyebrow, Heading, Lead } from './Typography';

export function PageIntro({ eyebrow, title, description, children }: {
  eyebrow: string; title: string; description?: string; children?: ReactNode;
}) {
  return (
    <section className="tp-container tp-section">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{title}</Heading>
      {description && <Lead>{description}</Lead>}
      {children && <div className="mt-10">{children}</div>}
    </section>
  );
}
