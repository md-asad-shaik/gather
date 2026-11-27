"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { categories } from "@/data/categories";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

export function EventFilters({ cities }: { cities: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const setParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (!value) next.delete(key);
      else next.set(key, value);
      if (key !== "page") next.delete("page");
      startTransition(() => {
        router.push(`${pathname}?${next.toString()}`);
      });
    },
    [params, pathname, router],
  );

  return (
    <div
      className={`grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6 ${pending ? "opacity-70" : ""}`}
    >
      <div className="lg:col-span-2">
        <Input
          label="Search"
          placeholder="Title, city, venue…"
          defaultValue={params.get("q") ?? ""}
          onChange={(e) => {
            const v = e.target.value;
            // debounce-ish via timeout on each keystroke replacement
            window.clearTimeout((window as unknown as { __g?: number }).__g);
            (window as unknown as { __g?: number }).__g = window.setTimeout(
              () => setParam("q", v),
              300,
            );
          }}
        />
      </div>
      <Select
        label="Category"
        placeholder="All"
        value={params.get("category") ?? ""}
        onChange={(e) => setParam("category", e.target.value)}
        options={categories.map((c) => ({ value: c.slug, label: c.name }))}
      />
      <Select
        label="City"
        placeholder="All cities"
        value={params.get("city") ?? ""}
        onChange={(e) => setParam("city", e.target.value)}
        options={cities.map((c) => ({ value: c, label: c }))}
      />
      <Input
        label="Date"
        type="date"
        value={params.get("date") ?? ""}
        onChange={(e) => setParam("date", e.target.value)}
      />
      <Select
        label="Price"
        placeholder="Any"
        value={params.get("price") ?? ""}
        onChange={(e) => setParam("price", e.target.value)}
        options={[
          { value: "free", label: "Free" },
          { value: "paid", label: "Paid" },
        ]}
      />
      <div className="sm:col-span-2 lg:col-span-6">
        <Select
          label="Sort"
          value={params.get("sort") ?? "date-asc"}
          onChange={(e) => setParam("sort", e.target.value)}
          options={[
            { value: "date-asc", label: "Date · soonest" },
            { value: "date-desc", label: "Date · latest" },
            { value: "price-asc", label: "Price · low to high" },
            { value: "price-desc", label: "Price · high to low" },
          ]}
        />
      </div>
    </div>
  );
}
