import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/cn'

type Props = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  children: ReactNode;
}

export default function Button({
  type = "button",
  disabled,
  className = "",
  variant = "primary",
  loading = false,
  children,
  ...props
}: Props) {

  return (
    <button
      {...props}
      className={cn(`text-button button button--${variant}`, className)}
      type={type}
      aria-disabled={loading || disabled}
      aria-busy={loading || undefined}
    >
      <span>{children}</span>
    </button>
  );
}
