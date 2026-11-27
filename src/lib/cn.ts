import { clsx, type ClassValue } from "clsx";

/** Tiny className helper — merges conditional Tailwind classes */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
