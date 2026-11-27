/**
 * Pure booking rules — easy to unit test (no localStorage).
 * Interview tip: separate "rules" from "storage" so logic is testable.
 */

import type { Booking, Event } from "@/types";

export type BookAttempt =
  | { ok: true }
  | { ok: false; error: string };

export function canBookEvent(
  event: Event | undefined,
  bookings: Booking[],
  userId: string,
  now = Date.now(),
): BookAttempt {
  if (!event) return { ok: false, error: "Event not found" };

  if (new Date(event.startDate).getTime() < now) {
    return { ok: false, error: "You can't book a past event" };
  }

  const already = bookings.some(
    (b) =>
      b.userId === userId &&
      b.eventId === event.id &&
      b.status === "CONFIRMED",
  );
  if (already) {
    return { ok: false, error: "You already booked this event" };
  }

  const confirmed = bookings.filter(
    (b) => b.eventId === event.id && b.status === "CONFIRMED",
  ).length;

  if (confirmed >= event.capacity) {
    return { ok: false, error: "No seats left" };
  }

  return { ok: true };
}

export function seatsLeft(event: Event, bookings: Booking[]) {
  const confirmed = bookings.filter(
    (b) => b.eventId === event.id && b.status === "CONFIRMED",
  ).length;
  return Math.max(0, event.capacity - confirmed);
}
