import { EventCard } from "@/components/events/EventCard";
import { Button } from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { events } from "@/data/events";
import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1800&q=80";

const featured = events.filter((e) => e.isFeatured).slice(0, 3);

export default function HomePage() {
  return (
    <main>
      {/* Hero — one composition: brand, line, CTAs, full-bleed photo */}
      <section className="relative min-h-[88vh] overflow-hidden bg-ink text-white">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          className="object-cover animate-fade"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
          <p className="animate-rise font-display text-6xl font-extrabold tracking-tight sm:text-7xl md:text-8xl">
            Gather
          </p>
          <p
            className="animate-rise mt-4 max-w-md text-lg text-white/80 sm:text-xl"
            style={{ animationDelay: "80ms" }}
          >
            Find the night. Book the seat.
          </p>
          <div
            className="animate-rise mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "140ms" }}
          >
            <Link href="/events">
              <Button size="lg" className="bg-white text-ink hover:bg-white/90">
                Browse events
              </Button>
            </Link>
            <Link href="/signup">
              <Button
                size="lg"
                variant="secondary"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                Host an event
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Happening soon
            </h2>
            <p className="mt-2 text-muted">
              Hand-picked nights worth showing up for.
            </p>
          </div>
          <Link
            href="/events"
            className="hidden text-sm font-medium text-accent hover:underline sm:inline"
          >
            See all
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Categories — one job */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Pick a vibe
          </h2>
          <p className="mt-2 text-muted">
            Jump straight into the kind of night you want.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/events?category=${c.slug}`}
                className="rounded-2xl border border-line bg-paper px-4 py-6 text-center transition-[border-color,background-color] duration-200 hover:border-accent hover:bg-accent-soft"
              >
                <span className="font-display text-lg font-semibold">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Three steps
        </h2>
        <p className="mt-2 text-muted">From scroll to seat in minutes.</p>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Browse",
              d: "Filter by city, category, date, or free nights.",
            },
            {
              n: "2",
              t: "Book",
              d: "Grab a seat before it fills — one booking per event.",
            },
            {
              n: "3",
              t: "Show up",
              d: "Track upcoming tickets in My bookings. Cancel anytime.",
            },
          ].map((step) => (
            <li key={step.n} className="relative pl-14">
              <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-display text-lg font-bold text-white">
                {step.n}
              </span>
              <h3 className="font-display text-xl font-semibold">{step.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-line bg-accent text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-16 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Ready when you are
            </h2>
            <p className="mt-2 text-white/80">
              {events.length} events live in the demo — try booking as a guest
              user.
            </p>
          </div>
          <Link href="/events">
            <Button
              size="lg"
              className="bg-white text-accent hover:bg-white/90"
            >
              Explore events
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
