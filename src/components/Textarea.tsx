import type { ComponentPropsWithoutRef } from "react";
import { cn } from '@/lib/cn'
import { useId } from 'react';

type Props = {
  label: string;
  error?: string;
  size?: "sm" | "md" | "lg";
} & Omit<ComponentPropsWithoutRef<"textarea">, "size">;

export default function Textarea({
  disabled,
  label,
  error,
  size = "sm",
  ...props
}: Props) {

  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1 w-full">
      <label className={cn("flex flex-col type-label text-default gap-1")}>
        {label}
        <textarea
          id={id}
          className={cn(
            "text-primary type-body bg-primary border resize-none rounded-(--radius-control) p-(--padding-x) transition duration-500 motion-reduce:transition-none",
            !!error && "text-red-900 bg-danger-muted border-danger focus-visible:outline-focus-ring-danger",
            disabled && "opacity-disabled")}
          aria-disabled={disabled}
          aria-invalid={!!error ? true : undefined}
          aria-describedby={[props["aria-describedby"], error && errorId].filter(Boolean).join(" ") || undefined}
          data-size={size}
          rows={3}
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
