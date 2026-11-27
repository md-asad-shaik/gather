import { format, isPast, parseISO } from "date-fns";

export function formatEventDate(iso: string) {
  return format(parseISO(iso), "EEE, d MMM yyyy · h:mm a");
}

export function formatShortDate(iso: string) {
  return format(parseISO(iso), "d MMM");
}

export function formatPrice(price: number) {
  if (price <= 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function isEventPast(iso: string) {
  return isPast(parseISO(iso));
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
