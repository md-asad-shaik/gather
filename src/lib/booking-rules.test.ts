import { describe, expect, it } from "vitest";
import { canBookEvent, seatsLeft } from "./booking-rules";
import type { Booking, Event } from "@/types";

const event: Event = {
  id: "evt-test",
  title: "Test Night",
  slug: "test-night",
  description: "A test event",
  bannerUrl: "https://example.com/a.jpg",
  venue: "Hall",
  city: "Mumbai",
  startDate: new Date(Date.now() + 86_400_000).toISOString(),
  endDate: new Date(Date.now() + 90_000_000).toISOString(),
  capacity: 2,
  price: 0,
  isFeatured: false,
  categoryId: "cat-music",
  organizerId: "user-organizer",
};

describe("canBookEvent", () => {
  it("blocks booking a past event", () => {
    const past = {
      ...event,
      startDate: new Date(Date.now() - 86_400_000).toISOString(),
    };
    const result = canBookEvent(past, [], "user-1");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/past/i);
  });

  it("blocks double booking", () => {
    const bookings: Booking[] = [
      {
        id: "b1",
        userId: "user-1",
        eventId: event.id,
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
      },
    ];
    const result = canBookEvent(event, bookings, "user-1");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/already/i);
  });

  it("blocks when seats are full", () => {
    const bookings: Booking[] = [
      {
        id: "b1",
        userId: "u1",
        eventId: event.id,
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
      },
      {
        id: "b2",
        userId: "u2",
        eventId: event.id,
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
      },
    ];
    const result = canBookEvent(event, bookings, "u3");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/seats/i);
  });

  it("allows a valid booking", () => {
    const result = canBookEvent(event, [], "user-1");
    expect(result).toEqual({ ok: true });
  });
});

describe("seatsLeft", () => {
  it("subtracts confirmed bookings from capacity", () => {
    const bookings: Booking[] = [
      {
        id: "b1",
        userId: "u1",
        eventId: event.id,
        status: "CONFIRMED",
        createdAt: new Date().toISOString(),
      },
      {
        id: "b2",
        userId: "u2",
        eventId: event.id,
        status: "CANCELLED",
        createdAt: new Date().toISOString(),
      },
    ];
    expect(seatsLeft(event, bookings)).toBe(1);
  });
});
