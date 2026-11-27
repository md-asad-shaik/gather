/**
 * Events live in seed data + optional localStorage overrides
 * (when organizers create/edit events in the browser).
 */

import { events as seedEvents } from "@/data/events";
import { slugify } from "@/lib/format";
import { readJson, writeJson } from "@/lib/storage";
import type { Event } from "@/types";

const CUSTOM_KEY = "gather.customEvents";
const DELETED_KEY = "gather.deletedEventIds";

function getCustomEvents(): Event[] {
  return readJson<Event[]>(CUSTOM_KEY, []);
}

function getDeletedIds(): string[] {
  return readJson<string[]>(DELETED_KEY, []);
}

/** All events visible in the app (client). Seed minus deletes, plus customs. */
export function getEvents(): Event[] {
  const deleted = new Set(getDeletedIds());
  const byId = new Map<string, Event>();

  for (const e of seedEvents) {
    if (!deleted.has(e.id)) byId.set(e.id, e);
  }
  for (const e of getCustomEvents()) {
    if (!deleted.has(e.id)) byId.set(e.id, e);
  }

  return [...byId.values()].sort(
    (a, b) =>
      new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );
}

/** Server-safe: seed only (for generateMetadata / SSR) */
export function getSeedEvents() {
  return seedEvents;
}

export function getEventById(id: string) {
  if (typeof window !== "undefined") {
    return getEvents().find((e) => e.id === id);
  }
  return seedEvents.find((e) => e.id === id);
}

export function getEventBySlug(slug: string) {
  if (typeof window !== "undefined") {
    return getEvents().find((e) => e.slug === slug);
  }
  return seedEvents.find((e) => e.slug === slug);
}

export function getFeaturedEvents() {
  return getEvents().filter((e) => e.isFeatured);
}

export function getEventsByOrganizer(organizerId: string) {
  return getEvents().filter((e) => e.organizerId === organizerId);
}

function uniqueSlug(base: string, excludeId?: string) {
  let slug = slugify(base) || "event";
  const all = getEvents();
  let n = 1;
  while (all.some((e) => e.slug === slug && e.id !== excludeId)) {
    slug = `${slugify(base)}-${n++}`;
  }
  return slug;
}

export type EventInput = {
  id?: string;
  title: string;
  description: string;
  bannerUrl: string;
  venue: string;
  city: string;
  startDate: string;
  endDate: string;
  capacity: number;
  price: number;
  isFeatured?: boolean;
  categoryId: string;
};

export function saveEvent(input: EventInput, organizerId: string): Event {
  const custom = getCustomEvents();
  const id =
    input.id ?? `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const slug = uniqueSlug(input.title, id);

  const event: Event = {
    id,
    slug,
    title: input.title,
    description: input.description,
    bannerUrl: input.bannerUrl,
    venue: input.venue,
    city: input.city,
    startDate: input.startDate,
    endDate: input.endDate,
    capacity: input.capacity,
    price: input.price,
    isFeatured: input.isFeatured ?? false,
    categoryId: input.categoryId,
    organizerId,
  };

  writeJson(CUSTOM_KEY, [...custom.filter((e) => e.id !== id), event]);
  return event;
}

export function deleteEvent(id: string, organizerId: string) {
  const event = getEventById(id);
  if (!event || event.organizerId !== organizerId) {
    return { ok: false as const, error: "Not allowed" };
  }

  writeJson(
    CUSTOM_KEY,
    getCustomEvents().filter((e) => e.id !== id),
  );

  if (seedEvents.some((e) => e.id === id)) {
    writeJson(DELETED_KEY, [...new Set([...getDeletedIds(), id])]);
  }

  return { ok: true as const };
}
