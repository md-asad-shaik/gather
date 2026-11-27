export default function EventsLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <div className="h-10 w-40 animate-pulse rounded-lg bg-line/60" />
      <div className="mt-8 h-36 animate-pulse rounded-2xl bg-line/40" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="aspect-[4/5] animate-pulse rounded-2xl bg-line/45"
          />
        ))}
      </div>
    </div>
  );
}
