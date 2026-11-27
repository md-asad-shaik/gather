"use client";

import { EventForm } from "@/components/events/EventForm";
import { useAuth } from "@/components/providers/AuthProvider";
import type { EventFormValues } from "@/lib/event-schema";
import { saveEvent } from "@/lib/events-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NewEventPage() {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login?next=/dashboard/events/new");
    else if (user.role !== "ORGANIZER") router.replace("/events");
  }, [user, ready, router]);

  function onSubmit(values: EventFormValues) {
    if (!user) return;
    const event = saveEvent(values, user.id);
    router.push(`/events/${event.slug}`);
  }

  if (!ready || !user || user.role !== "ORGANIZER") {
    return <div className="flex-1 p-16" />;
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        New event
      </h1>
      <p className="mt-2 text-muted">Upload a banner, set seats and price.</p>
      <div className="mt-8">
        <EventForm submitLabel="Create event" onSubmit={onSubmit} />
      </div>
    </main>
  );
}
