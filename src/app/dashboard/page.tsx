"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getConfirmedCount } from "@/lib/bookings";
import { deleteEvent, getEventsByOrganizer } from "@/lib/events-store";
import { formatShortDate, formatPrice } from "@/lib/format";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Event } from "@/types";

export default function DashboardPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login?next=/dashboard");
      return;
    }
    if (user.role !== "ORGANIZER") {
      router.replace("/events");
      return;
    }
    setEvents(getEventsByOrganizer(user.id));
  }, [user, ready, router]);

  function refresh() {
    if (user) setEvents(getEventsByOrganizer(user.id));
  }

  function onDelete(id: string) {
    if (!user) return;
    if (!window.confirm("Delete this event?")) return;
    const result = deleteEvent(id, user.id);
    if (result.ok) refresh();
  }

  if (!ready || !user || user.role !== "ORGANIZER") {
    return <div className="flex-1 p-16" />;
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-2 text-muted">Your events and booking counts.</p>
        </div>
        <Link href="/dashboard/events/new">
          <Button>New event</Button>
        </Link>
      </div>

      <div className="mt-10 space-y-3">
        {events.length === 0 ? (
          <EmptyState
            title="No events yet"
            description="Create your first event with a banner, date, and capacity."
            actionHref="/dashboard/events/new"
            actionLabel="Create event"
          />
        ) : (
          events.map((event) => {
            const count = getConfirmedCount(event.id);
            return (
              <div
                key={event.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-semibold">
                      {event.title}
                    </h2>
                    {event.isFeatured ? <Badge tone="accent">Featured</Badge> : null}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {formatShortDate(event.startDate)} · {event.city} ·{" "}
                    {formatPrice(event.price)}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    {count} booking{count === 1 ? "" : "s"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/dashboard/events/${event.id}/attendees`}>
                    <Button variant="secondary" size="sm">
                      Attendees
                    </Button>
                  </Link>
                  <Link href={`/dashboard/events/${event.id}/edit`}>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(event.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}
