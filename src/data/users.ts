import type { DemoUser } from "@/types";

/**
 * Demo accounts for reviewers / interviews.
 * Passwords are plain text on purpose — this is a client-only demo, not real auth.
 */
export const DEMO_PASSWORD = "Password123!";

export const demoUsers: DemoUser[] = [
  {
    id: "user-organizer",
    name: "Demo Organizer",
    email: "organizer@gather.test",
    password: DEMO_PASSWORD,
    role: "ORGANIZER",
  },
  {
    id: "user-attendee",
    name: "Demo User",
    email: "user@gather.test",
    password: DEMO_PASSWORD,
    role: "USER",
  },
];

export function findDemoUser(email: string, password: string) {
  return demoUsers.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
}
