"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { getEventBookings } from "@/lib/bookings";
import { getEventById } from "@/lib/events-store";
import { findUserById } from "@/lib/users-store";
import { formatEventDate } from "@/lib/format";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type Row = {
  id: string;
  name: string;
  email: string;
  bookedAt: string;
};

export default function AttendeesPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [rows, setRows] = useState<Row[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace(`/login?next=/dashboard/events/${params.id}/attendees`);
      return;
    }
    if (user.role !== "ORGANIZER") {
      router.replace("/events");
      return;
    }
    const event = getEventById(params.id);
    if (!event || event.organizerId !== user.id) {
      router.replace("/dashboard");
      return;
    }
    setTitle(event.title);
    const bookings = getEventBookings(event.id);
    setRows(
      bookings.map((b) => {
        const u = findUserById(b.userId);
        return {
          id: b.id,
          name: u?.name ?? "Unknown",
          email: u?.email ?? "—",
          bookedAt: b.createdAt,
        };
      }),
    );
  }, [user, ready, router, params.id]);

  const columns = useMemo<Column<Row>[]>(
    () => [
      { key: "name", header: "Name", cell: (r) => r.name },
      { key: "email", header: "Email", cell: (r) => r.email },
      {
        key: "bookedAt",
        header: "Booked",
        cell: (r) => formatEventDate(r.bookedAt),
      },
    ],
    [],
  );

  function exportCsv() {
    const header = "Name,Email,Booked At\n";
    const body = rows
      .map((r) => `"${r.name}","${r.email}","${r.bookedAt}"`)
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title || "attendees"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/dashboard" className="text-sm text-accent hover:underline">
            ← Dashboard
          </Link>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Attendees
          </h1>
          <p className="mt-1 text-muted">{title}</p>
        </div>
        <Button variant="secondary" onClick={exportCsv} disabled={rows.length === 0}>
          Export CSV
        </Button>
      </div>
      <div className="mt-8">
        <DataTable
          columns={columns}
          rows={rows}
          empty="No one has booked this event yet."
        />
      </div>
    </main>
  );
}
