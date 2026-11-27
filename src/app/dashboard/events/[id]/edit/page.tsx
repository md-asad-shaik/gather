"use client";

import { EventForm } from "@/components/events/EventForm";
import { useAuth } from "@/components/providers/AuthProvider";
import type { EventFormValues } from "@/lib/event-schema";
import { getEventById, saveEvent } from "@/lib/events-store";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Event } from "@/types";

export default function EditEventPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/login?next=/dashboard/events/${params.id}/edit`);
      return;
    }
    if (user.role !== "ORGANIZER") {
      router.replace("/events");
      return;
    }
    const found = getEventById(params.id);
    if (!found || found.organizerId !== user.id) {
      router.replace("/dashboard");
      return;
    }
    setEvent(found);
  }, [user, ready, router, params.id]);

  function onSubmit(values: EventFormValues) {
    if (!user || !event) return;
    const saved = saveEvent({ ...values, id: event.id }, user.id);
    router.push(`/events/${saved.slug}`);
  }

  if (!event) return <div className="flex-1 p-16" />;

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        Edit event
      </h1>
      <p className="mt-2 text-muted">{event.title}</p>
      <div className="mt-8">
        <EventForm
          submitLabel="Save changes"
          onSubmit={onSubmit}
          defaultValues={{
            title: event.title,
            description: event.description,
            bannerUrl: event.bannerUrl,
            venue: event.venue,
            city: event.city,
            startDate: event.startDate,
            endDate: event.endDate,
            capacity: event.capacity,
            price: event.price,
            categoryId: event.categoryId,
            isFeatured: event.isFeatured,
          }}
        />
      </div>
    </main>
  );
}
