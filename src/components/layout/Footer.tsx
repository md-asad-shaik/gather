import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">Gather</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
            Find the night. Book the seat. A portfolio event booking app built
            with Next.js.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-white/90">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            <li>
              <Link href="/events" className="hover:text-white">
                All events
              </Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-white">
                Create account
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-white">
                Organizer dashboard
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-white/90">Demo logins</p>
          <ul className="mt-3 space-y-2 font-mono text-xs text-white/65">
            <li>organizer@gather.test</li>
            <li>user@gather.test</li>
            <li>Password123!</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/45 sm:px-6">
        Built as a fresher portfolio project — client-side demo, no real payments.
      </div>
    </footer>
  );
}
