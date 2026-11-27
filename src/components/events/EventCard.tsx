import { Badge } from "@/components/ui/Badge";
import { getCategoryById } from "@/data/categories";
import { formatPrice, formatShortDate } from "@/lib/format";
import type { Event } from "@/types";
import Image from "next/image";
import Link from "next/link";

export function EventCard({ event }: { event: Event }) {
  const category = getCategoryById(event.categoryId);

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-ink/25 active:scale-[0.99]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-paper">
        {event.bannerUrl.startsWith("data:") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.bannerUrl}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <Image
            src={event.bannerUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          />
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {event.price <= 0 ? <Badge tone="good">Free</Badge> : null}
          {category ? <Badge>{category.name}</Badge> : null}
        </div>
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs text-muted">
          {formatShortDate(event.startDate)} · {event.city}
        </p>
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-ink">
          {event.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{event.venue}</p>
        <p className="pt-1 text-sm font-medium text-ink">
          {formatPrice(event.price)}
        </p>
      </div>
    </Link>
  );
}
