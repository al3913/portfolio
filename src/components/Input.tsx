import type { ComponentPropsWithoutRef } from "react";
import { cn } from '@/lib/cn'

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
  return (
    <div className="flex flex-col gap-1">
      <label className={cn("flex flex-col w-full text-label text-default gap-1")}>
        {label}
        <input
          {...props}
          className={cn(
            "text-primary text-body bg-primary rounded-(--radius-control) h-(--control-h) px-(--padding-x)",
            !!error && "text-red-900 bg-danger-muted border border-danger focus-visible:outline-focus-ring-danger")}
          type={type}
          aria-disabled={disabled}
          data-size={size}
        />
      </label>
      {!!error &&
        <span className="text-label text-danger">
          {error}
        </span>
      }
    </div>
  );
}
