export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
      <div className="h-10 w-48 animate-pulse rounded-lg bg-line/60" />
      <div className="mt-4 h-4 w-72 animate-pulse rounded bg-line/40" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="aspect-[16/10] animate-pulse rounded-2xl bg-line/50"
          />
        ))}
      </div>
    </div>
  );
}
