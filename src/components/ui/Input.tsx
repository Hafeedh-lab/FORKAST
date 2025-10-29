'use client';

import { cn } from '@/lib/utils';
import { forwardRef, InputHTMLAttributes, useId } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  descriptionId?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, className, required, descriptionId, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? props.name ?? generatedId;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-sm font-medium text-caf-noir" htmlFor={inputId}>
            {label} {required ? <span className="text-error" aria-hidden="true">*</span> : null}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-describedby={[helperId, descriptionId, errorId].filter(Boolean).join(' ') || undefined}
          aria-invalid={Boolean(error)}
          className={cn('input w-full', error && 'border-error focus:border-error focus:ring-error/20', className)}
          required={required}
          {...props}
        />
        {helperText && !error ? (
          <p id={helperId} className="text-xs text-gray-500">
            {helperText}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="text-xs font-medium text-error">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
