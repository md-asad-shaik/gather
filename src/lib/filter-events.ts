import type { Event } from "@/types";
import { getCategoryBySlug } from "@/data/categories";

export type EventFilters = {
  q?: string;
  category?: string;
  city?: string;
  date?: string; // YYYY-MM-DD
  price?: "free" | "paid" | "";
  sort?: "date-asc" | "date-desc" | "price-asc" | "price-desc";
  page?: number;
};

export const PAGE_SIZE = 9;

export function filterEvents(events: Event[], filters: EventFilters) {
  let list = [...events];

  if (filters.q?.trim()) {
    const q = filters.q.trim().toLowerCase();
    list = list.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q),
    );
  }

  if (filters.category) {
    const cat = getCategoryBySlug(filters.category);
    if (cat) list = list.filter((e) => e.categoryId === cat.id);
  }

  if (filters.city) {
    list = list.filter(
      (e) => e.city.toLowerCase() === filters.city!.toLowerCase(),
    );
  }

  if (filters.date) {
    list = list.filter((e) => e.startDate.slice(0, 10) === filters.date);
  }

  if (filters.price === "free") {
    list = list.filter((e) => e.price <= 0);
  } else if (filters.price === "paid") {
    list = list.filter((e) => e.price > 0);
  }

  switch (filters.sort) {
    case "date-desc":
      list.sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
      );
      break;
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "date-asc":
    default:
      list.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
      );
  }

  return list;
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    total: items.length,
  };
}
