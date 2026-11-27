import type { Category } from "@/types";

/** Fixed category list — used for filters and landing page chips */
export const categories: Category[] = [
  { id: "cat-music", name: "Music", slug: "music" },
  { id: "cat-tech", name: "Tech", slug: "tech" },
  { id: "cat-sports", name: "Sports", slug: "sports" },
  { id: "cat-arts", name: "Arts", slug: "arts" },
  { id: "cat-food", name: "Food & Drink", slug: "food-drink" },
  { id: "cat-business", name: "Business", slug: "business" },
];

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
