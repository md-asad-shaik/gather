"use client";

import { EventCard } from "@/components/events/EventCard";
import { EventFilters } from "@/components/events/EventFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { filterEvents, paginate } from "@/lib/filter-events";
import { getEvents } from "@/lib/events-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

export function EventsCatalog() {
  const params = useSearchParams();
  const router = useRouter();

  const all = useMemo(() => {
    // Read on client each filter change so organizer-created events appear
    return getEvents();
  }, [params]);
  const cities = useMemo(
    () => [...new Set(all.map((e) => e.city))].sort(),
    [all],
  );

  const filters = {
    q: params.get("q") ?? undefined,
    category: params.get("category") ?? undefined,
    city: params.get("city") ?? undefined,
    date: params.get("date") ?? undefined,
    price: (params.get("price") as "free" | "paid" | "") || undefined,
    sort:
      (params.get("sort") as
        | "date-asc"
        | "date-desc"
        | "price-asc"
        | "price-desc") || "date-asc",
    page: Number(params.get("page") || "1"),
  };

  const filtered = filterEvents(all, filters);
  const { items, page, totalPages, total } = paginate(filtered, filters.page);

  function goPage(next: number) {
    const p = new URLSearchParams(params.toString());
    p.set("page", String(next));
    router.push(`/events?${p.toString()}`);
  }

  return (
    <div className="space-y-8">
      <EventFilters cities={cities} />
      <p className="text-sm text-muted">
        {total} event{total === 1 ? "" : "s"}
      </p>
      {items.length === 0 ? (
        <EmptyState
          title="No events match"
          description="Try clearing a filter or searching a different city."
          actionHref="/events"
          actionLabel="Clear filters"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
      <Pagination page={page} totalPages={totalPages} onChange={goPage} />
    </div>
  );
}
