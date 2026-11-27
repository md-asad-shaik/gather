/**
 * Booking persistence (localStorage) + rules from booking-rules.ts
 */

import { canBookEvent, seatsLeft } from "@/lib/booking-rules";
import { getEventById } from "@/lib/events-store";
import { readJson, writeJson } from "@/lib/storage";
import type { Booking } from "@/types";

const BOOKINGS_KEY = "gather.bookings";

function uid() {
  return `bk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getAllBookings(): Booking[] {
  return readJson<Booking[]>(BOOKINGS_KEY, []);
}

export function getUserBookings(userId: string) {
  return getAllBookings().filter((b) => b.userId === userId);
}

export function getEventBookings(eventId: string) {
  return getAllBookings().filter(
    (b) => b.eventId === eventId && b.status === "CONFIRMED",
  );
}

export function getConfirmedCount(eventId: string) {
  return getEventBookings(eventId).length;
}

export function getSeatsLeft(eventId: string) {
  const event = getEventById(eventId);
  if (!event) return 0;
  return seatsLeft(event, getAllBookings());
}

export function bookEvent(
  userId: string,
  eventId: string,
): { ok: true; booking: Booking } | { ok: false; error: string } {
  const event = getEventById(eventId);
  const bookings = getAllBookings();
  const check = canBookEvent(event, bookings, userId);
  if (!check.ok) return check;
  if (!event) return { ok: false, error: "Event not found" };

  const cancelled = bookings.find(
    (b) =>
      b.userId === userId &&
      b.eventId === eventId &&
      b.status === "CANCELLED",
  );

  let booking: Booking;
  if (cancelled) {
    booking = {
      ...cancelled,
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    };
    writeJson(
      BOOKINGS_KEY,
      bookings.map((b) => (b.id === cancelled.id ? booking : b)),
    );
  } else {
    booking = {
      id: uid(),
      userId,
      eventId,
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    };
    writeJson(BOOKINGS_KEY, [...bookings, booking]);
  }

  return { ok: true, booking };
}

export function cancelBooking(
  userId: string,
  bookingId: string,
): { ok: true } | { ok: false; error: string } {
  const bookings = getAllBookings();
  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking || booking.userId !== userId) {
    return { ok: false, error: "Booking not found" };
  }
  if (booking.status === "CANCELLED") {
    return { ok: false, error: "Booking already cancelled" };
  }

  writeJson(
    BOOKINGS_KEY,
    bookings.map((b) =>
      b.id === bookingId ? { ...b, status: "CANCELLED" as const } : b,
    ),
  );

  return { ok: true };
}

export function ensureSampleBookings(userId: string) {
  const bookings = getAllBookings();
  if (bookings.length > 0) return;

  writeJson(BOOKINGS_KEY, [
    {
      id: "bk_sample_1",
      userId,
      eventId: "evt-02",
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    },
    {
      id: "bk_sample_2",
      userId,
      eventId: "evt-05",
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
    },
  ] satisfies Booking[]);
}
