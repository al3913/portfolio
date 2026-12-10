import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn'

type Props = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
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

  return (
    <button
      {...props}
      className={cn(`text-button button button--${variant} flex items-center justify-center`, className)}
      type={type}
      data-icon-only={icon && !children || undefined}
      data-size={size}
      aria-disabled={loading || disabled}
      aria-busy={loading || undefined}
    >
      <span className="inline-flex gap-[calc(0.5*var(--padding-x))] items-center">{icon}{children}</span>
    </button>
  );
}
