"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const linkClass = (active: boolean) =>
  cn(
    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    active ? "bg-ink/5 text-ink" : "text-muted hover:text-ink",
  );

const btnLink =
  "inline-flex h-9 items-center justify-center rounded-xl px-3 text-sm font-medium transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96]";

/**
 * Auth UI must wait until after mount.
 * Interview tip: server HTML can't read localStorage, so we render a stable
 * placeholder first, then swap in login/user on the client — avoids hydration mismatch.
 */
export function Header() {
  const pathname = usePathname();
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Until mounted+ready, only show public nav (matches SSR)
  const showAuthUi = mounted && ready;
  const visible = [
    { href: "/events", label: "Events" },
    ...(showAuthUi && user
      ? [{ href: "/my-bookings", label: "My bookings" }]
      : []),
    ...(showAuthUi && user?.role === "ORGANIZER"
      ? [{ href: "/dashboard", label: "Dashboard" }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-ink"
        >
          Gather
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {visible.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(pathname.startsWith(l.href))}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-[9.5rem] items-center justify-end gap-2 md:flex">
          {!showAuthUi ? (
            <div
              className="h-9 w-24 rounded-lg bg-line/40"
              aria-hidden
              suppressHydrationWarning
            />
          ) : user ? (
            <>
              <span className="max-w-[140px] truncate text-sm text-muted">
                {user.name}
              </span>
              <Button variant="secondary" size="sm" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(btnLink, "text-ink hover:bg-ink/5")}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className={cn(btnLink, "bg-accent text-accent-ink hover:bg-[#1a46e0]")}
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
        >
          Menu
        </button>
      </div>

      {open ? (
        <div className="border-t border-line px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {visible.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              {!showAuthUi ? null : user ? (
                <Button
                  variant="secondary"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  Log out ({user.name})
                </Button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className={cn(
                      btnLink,
                      "w-full border border-line bg-surface text-ink",
                    )}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className={cn(
                      btnLink,
                      "w-full bg-accent text-accent-ink",
                    )}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
