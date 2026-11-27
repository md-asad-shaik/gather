/**
 * Shared TypeScript types for Gather.
 * Interview tip: types describe the "shape" of data — no database needed.
 */

export type Role = "USER" | "ORGANIZER";

export type BookingStatus = "CONFIRMED" | "CANCELLED";

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Event = {
  id: string;
  title: string;
  slug: string; // used in URL: /events/neon-nights-live
  description: string;
  bannerUrl: string;
  venue: string;
  city: string;
  startDate: string; // ISO date string so JSON stays simple
  endDate: string;
  capacity: number;
  price: number; // 0 = free
  isFeatured: boolean;
  categoryId: string;
  organizerId: string;
};

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string; // plain text OK for demo-only portfolio
  role: Role;
};

/** What we store in localStorage after login (never keep the password) */
export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Booking = {
  id: string;
  userId: string;
  eventId: string;
  status: BookingStatus;
  createdAt: string;
};
