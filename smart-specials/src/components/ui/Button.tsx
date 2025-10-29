import { cloneElement } from 'react';
import type { ButtonHTMLAttributes, ReactElement } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonStyles = cva(
  'inline-flex items-center justify-center rounded-full text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-sea-green text-white hover:bg-sea-green/90',
        outline: 'border border-ash-gray text-caf-noir hover:border-sea-green hover:text-sea-green',
        ghost: 'text-sea-green hover:bg-sea-green/10',
      },
      size: {
        sm: 'px-3 py-2 text-sm',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

type ButtonBaseProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & {
    asChild?: boolean;
  };

export function Button({
  asChild,
  variant,
  size,
  className,
  children,
  type = 'button',
  ...props
}: ButtonBaseProps) {
  const classes = cn(buttonStyles({ variant, size }), className);

  if (asChild && children && typeof children === 'object') {
    const { type: _ignored, ...restProps } = props;
    return cloneElement(children as ReactElement, {
      className: cn(classes, (children as ReactElement).props.className),
      ...restProps,
    });
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
