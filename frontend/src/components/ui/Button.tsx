import type { AnchorHTMLAttributes, ButtonHTMLAttributes, Ref } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type VariantProps = { variant?: Variant };

function buttonClass(variant: Variant, className?: string) {
  return ['tp-button', 'tp-button--' + variant, className].filter(Boolean).join(' ');
}

export function Button({ variant = 'primary', className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps & { ref?: Ref<HTMLButtonElement> }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'primary', className, ...props }: LinkProps & VariantProps) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function ExternalButton({ variant = 'primary', className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
