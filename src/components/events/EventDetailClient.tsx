"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { getCategoryById } from "@/data/categories";
import {
  bookEvent,
  getSeatsLeft,
  getUserBookings,
} from "@/lib/bookings";
import { getEventBySlug } from "@/lib/events-store";
import { formatEventDate, formatPrice, isEventPast } from "@/lib/format";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function EventDetailClient({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [seats, setSeats] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [booked, setBooked] = useState(false);
  const event = getEventBySlug(slug);

  useEffect(() => {
    if (!event) return;
    setSeats(getSeatsLeft(event.id));
    if (user) {
      setBooked(
        getUserBookings(user.id).some(
          (b) => b.eventId === event.id && b.status === "CONFIRMED",
        ),
      );
    }
  }, [event, user]);

  if (!event) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Event not found</h1>
        <Link href="/events" className="mt-4 inline-block text-accent">
          Back to events
        </Link>
      </div>
    );
  }

  const past = isEventPast(event.startDate);
  const category = getCategoryById(event.categoryId);

  function handleBook() {
    if (!event) return;
    if (!user) {
      router.push(`/login?next=/events/${slug}`);
      return;
    }
    const result = bookEvent(user.id, event.id);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    setBooked(true);
    setSeats(getSeatsLeft(event.id));
    setMessage("You're booked. See My bookings for details.");
  }

  const panel = (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_30px_rgba(11,18,32,0.06)]">
      <p className="font-display text-2xl font-bold">{formatPrice(event.price)}</p>
      <p className="mt-2 text-sm text-muted">
        {seats === null
          ? "Checking seats…"
          : seats === 0
            ? "Sold out"
            : `${seats} seat${seats === 1 ? "" : "s"} left`}
      </p>
      <div className="mt-5 space-y-2">
        {!ready ? (
          <div className="h-11 animate-pulse rounded-xl bg-line/50" />
        ) : booked ? (
          <Button className="w-full" variant="secondary" disabled>
            Booked
          </Button>
        ) : past ? (
          <Button className="w-full" variant="secondary" disabled>
            Event ended
          </Button>
        ) : seats === 0 ? (
          <Button className="w-full" variant="secondary" disabled>
            Sold out
          </Button>
        ) : (
          <Button className="w-full" size="lg" onClick={handleBook}>
            {user ? "Book ticket" : "Log in to book"}
          </Button>
        )}
        {booked ? (
          <Link href="/my-bookings" className="block">
            <Button variant="ghost" className="w-full">
              View my bookings
            </Button>
          </Link>
        ) : null}
      </div>
      {message ? (
        <p className="mt-3 text-sm text-good">{message}</p>
      ) : null}
    </div>
  );

  if (compact) return panel;

  // Full page for custom (non-seed) events
  return (
    <main className="flex-1">
      <div className="relative h-[42vh] min-h-[280px] w-full overflow-hidden bg-ink">
        {event.bannerUrl.startsWith("data:") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.bannerUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={event.bannerUrl}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          {category ? (
            <p className="text-sm font-medium text-accent">{category.name}</p>
          ) : null}
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
            {event.title}
          </h1>
          <p className="mt-6 text-muted leading-relaxed">{event.description}</p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">When</dt>
              <dd className="mt-1 font-medium">
                {formatEventDate(event.startDate)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Where</dt>
              <dd className="mt-1 font-medium">
                {event.venue}, {event.city}
              </dd>
            </div>
          </dl>
        </div>
        {panel}
      </div>
    </main>
  );
}
