import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">Gather</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
            Find the night. Book the seat.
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
                For organizers
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-white/90">Account</p>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            <li>
              <Link href="/login" className="hover:text-white">
                Log in
              </Link>
            </li>
            <li>
              <Link href="/my-bookings" className="hover:text-white">
                My bookings
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/45 sm:px-6">
        © {new Date().getFullYear()} Gather
      </div>
    </footer>
  );
}
