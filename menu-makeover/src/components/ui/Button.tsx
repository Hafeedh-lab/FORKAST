import clsx from 'clsx';
import { ButtonHTMLAttributes } from 'react';

const baseStyles = 'inline-flex items-center justify-center rounded-full font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-air-force-blue disabled:opacity-60 disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-sea-green text-white shadow-lg shadow-sea-green/20 hover:bg-sea-green/90',
  outline: 'border border-caf-noir/20 text-caf-noir hover:border-caf-noir/40',
  subtle: 'bg-air-force-blue/10 text-air-force-blue hover:bg-air-force-blue/20',
} as const;

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-base',
  lg: 'px-6 py-4 text-lg',
} as const;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button className={clsx(baseStyles, variants[variant], sizes[size], className)} {...props} />
  );
}
