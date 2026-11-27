/**
 * Client-side auth via localStorage.
 * Interview: login checks users in memory/localStorage, then saves session (no password).
 */

import { findUser, signupUser } from "@/lib/users-store";
import { readJson, removeKey, writeJson } from "@/lib/storage";
import type { Role, SessionUser } from "@/types";

const SESSION_KEY = "gather.session";

export function getSession(): SessionUser | null {
  return readJson<SessionUser | null>(SESSION_KEY, null);
}

export function setSession(user: SessionUser) {
  writeJson(SESSION_KEY, user);
}

export function login(
  email: string,
  password: string,
): { ok: true; user: SessionUser } | { ok: false; error: string } {
  const found = findUser(email.trim(), password);
  if (!found) {
    return { ok: false, error: "Invalid email or password" };
  }

  const user: SessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
  };

  setSession(user);
  return { ok: true, user };
}

export function signup(input: {
  name: string;
  email: string;
  password: string;
  role: Role;
}) {
  const result = signupUser(input);
  if (result.ok) setSession(result.user);
  return result;
}

export function logout() {
  removeKey(SESSION_KEY);
}

export function isOrganizer(user: SessionUser | null) {
  return user?.role === "ORGANIZER";
}
