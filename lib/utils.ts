import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merges class names with `clsx`, then resolves conflicting Tailwind utility classes with
 * `tailwind-merge` so the last one wins.
 * @param inputs - Class name values (strings, conditionals, arrays, objects) accepted by `clsx`.
 * @returns The merged, de-duplicated class name string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
