import { EventsCatalog } from "@/components/events/EventsCatalog";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Events",
  description: "Browse and filter upcoming events on Gather.",
};

export default function EventsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Events
        </h1>
        <p className="mt-2 text-muted">
          Search, filter, and sort — filters stay in the URL.
        </p>
      </div>
      <Suspense
        fallback={
          <div className="h-40 animate-pulse rounded-2xl bg-line/40" />
        }
      >
        <EventsCatalog />
      </Suspense>
    </main>
  );
}
