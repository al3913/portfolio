import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Teach tailwind-merge our custom typography utilities (globals.css `@utility type-*`),
 *  so they override each other and never collide with other classes. */
const twMerge = extendTailwindMerge<"typography">({
  extend: {
    classGroups: {
      typography: [{ type: ["display", "headline", "title", "body", "label", "button"] }],
    },
  },
});

/** Join conditional class names and resolve conflicting Tailwind classes (last one wins). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
