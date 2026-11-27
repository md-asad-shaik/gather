import { EventDetailClient } from "@/components/events/EventDetailClient";
import { getCategoryById } from "@/data/categories";
import { getSeedEvents } from "@/lib/events-store";
import { formatEventDate, formatPrice } from "@/lib/format";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getSeedEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getSeedEvents().find((e) => e.slug === slug);
  if (!event) return { title: "Event" };

  return {
    title: event.title,
    description: event.description.slice(0, 160),
    openGraph: {
      title: event.title,
      description: event.description.slice(0, 160),
      images: [{ url: event.bannerUrl }],
      type: "website",
    },
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = getSeedEvents().find((e) => e.slug === slug);
  // Custom (localStorage) events still render via client fallback
  if (!event) {
    return <EventDetailClient slug={slug} />;
  }

  const category = getCategoryById(event.categoryId);

  return (
    <main className="flex-1">
      <div className="relative h-[42vh] min-h-[280px] w-full overflow-hidden bg-ink">
        <Image
          src={event.bannerUrl}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          {category ? (
            <p className="text-sm font-medium text-accent">{category.name}</p>
          ) : null}
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {event.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            {event.description}
          </p>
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
            <div>
              <dt className="text-xs text-muted">Price</dt>
              <dd className="mt-1 font-medium">{formatPrice(event.price)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Capacity</dt>
              <dd className="mt-1 font-medium">{event.capacity} seats</dd>
            </div>
          </dl>
        </div>

        <EventDetailClient slug={slug} compact />
      </div>
    </main>
  );
}
