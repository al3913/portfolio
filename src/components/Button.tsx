'use client'

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { IconNode } from 'morphicons';
import { MorphIcon } from 'morphicons/react';
import { cn } from '@/lib/cn'
import { ICONOIR_STROKE_WIDTH } from '@/icons/iconoir';
import { SpinnerArc } from '@/icons/spinner';

/** Matches the 2px border of the CSS ::after spinner. */
const SPINNER_STROKE_WIDTH = 2;

type Props = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  size?: "sm" | "md" | "lg";
  icon?: IconNode;
} & (
    {
      children?: ReactNode;
      "aria-label": string;
    }
    |
    {
      children: ReactNode;
      "aria-label"?: string;
    }
  )

export default function Button({
  type = "button",
  disabled,
  className = "",
  variant = "primary",
  size = "sm",
  loading = false,
  icon,
  children,
  ...props
}: Props) {
  const iconOnly = !!icon && !children;
  // Icon-only buttons morph their icon into the spinner; others use the CSS ::after spinner.
  const showSpinner = loading && iconOnly;

  return (
    <button
      {...props}
      className={cn(`text-button button button--${variant} flex items-center justify-center`, className)}
      type={type}
      data-icon-only={iconOnly || undefined}
      data-size={size}
      aria-disabled={loading || disabled}
      aria-busy={loading || undefined}
    >
      <span className="inline-flex gap-[calc(0.5*var(--padding-x))] items-center">
        {icon && (
          <MorphIcon
            icon={showSpinner ? SpinnerArc : icon}
            size={24}
            strokeWidth={showSpinner ? SPINNER_STROKE_WIDTH : ICONOIR_STROKE_WIDTH}
            className={cn("transition-[stroke-width] duration-300", showSpinner && "animate-spin [animation-delay:225ms]")}
            spring="smooth"
            reducedMotion="user"
          />
        )}
        {children}
      </span>
    </button>
  );
}
