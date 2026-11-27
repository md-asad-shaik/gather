"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { cancelBooking, getUserBookings } from "@/lib/bookings";
import { getEventById } from "@/lib/events-store";
import { formatEventDate, isEventPast } from "@/lib/format";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Booking } from "@/types";

export default function MyBookingsPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login?next=/my-bookings");
      return;
    }
    setBookings(getUserBookings(user.id));
  }, [user, ready, router]);

  const { upcoming, past } = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED");
    const up: Booking[] = [];
    const pa: Booking[] = [];
    for (const b of confirmed) {
      const event = getEventById(b.eventId);
      if (!event) continue;
      if (isEventPast(event.startDate)) pa.push(b);
      else up.push(b);
    }
    return { upcoming: up, past: pa };
  }, [bookings]);

  function refresh() {
    if (user) setBookings(getUserBookings(user.id));
  }

  function onCancel(id: string) {
    if (!user) return;
    const result = cancelBooking(user.id, id);
    if (result.ok) refresh();
  }

  if (!ready || !user) {
    return <div className="flex-1 p-16" />;
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight">
        My bookings
      </h1>
      <p className="mt-2 text-muted">Upcoming and past tickets.</p>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold">Upcoming</h2>
        <div className="mt-4 space-y-3">
          {upcoming.length === 0 ? (
            <EmptyState
              title="No upcoming bookings"
              description="Browse events and grab a seat."
              actionHref="/events"
              actionLabel="Browse events"
            />
          ) : (
            upcoming.map((b) => (
              <BookingRow key={b.id} booking={b} onCancel={onCancel} />
            ))
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold">Past</h2>
        <div className="mt-4 space-y-3">
          {past.length === 0 ? (
            <p className="text-sm text-muted">No past bookings yet.</p>
          ) : (
            past.map((b) => <BookingRow key={b.id} booking={b} />)
          )}
        </div>
      </section>
    </main>
  );
}

function BookingRow({
  booking,
  onCancel,
}: {
  booking: Booking;
  onCancel?: (id: string) => void;
}) {
  const event = getEventById(booking.eventId);
  if (!event) return null;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link
          href={`/events/${event.slug}`}
          className="font-display text-lg font-semibold hover:text-accent"
        >
          {event.title}
        </Link>
        <p className="mt-1 text-sm text-muted">
          {formatEventDate(event.startDate)} · {event.city}
        </p>
        <div className="mt-2">
          <Badge tone="good">Confirmed</Badge>
        </div>
      </div>
      {onCancel ? (
        <Button variant="secondary" size="sm" onClick={() => onCancel(booking.id)}>
          Cancel booking
        </Button>
      ) : null}
    </div>
  );
}
