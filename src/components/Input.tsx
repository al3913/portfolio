import type { ComponentPropsWithoutRef } from "react";
import { cn } from '@/lib/cn'
import { useId } from 'react';

type InputProps = {
  label: string;
  error?: string;
  size?: "sm" | "md" | "lg";
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

export default function Input({
  type = "text",
  disabled,
  label,
  error,
  size = "sm",
  ...props
}: InputProps) {

  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1 w-full">
      <label className={cn("flex flex-col type-label text-default gap-1")}>
        {label}
        <input
          id={id}
          className={cn(
            "text-primary type-body bg-primary border rounded-(--radius-control) h-(--control-h) px-(--padding-x) transition duration-500 motion-reduce:transition-none",
            !!error && "text-red-900 bg-danger-muted border-danger focus-visible:outline-focus-ring-danger",
            disabled && "opacity-disabled")}
          type={type}
          aria-disabled={disabled}
          aria-invalid={!!error ? true : undefined}
          aria-describedby={[props["aria-describedby"], error && errorId].filter(Boolean).join(" ") || undefined}
          data-size={size}
          {...props}
        />
      </label>
      {!!error &&
        <span id={`${id}-error`} className="type-label text-danger">
          {error}
        </span>
      }
    </div>
  );
}
