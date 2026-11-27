"use client";

import { Button } from "@/components/ui/Button";

export default function EventsError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-bold">Couldn’t load events</h1>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
