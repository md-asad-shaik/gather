import { demoUsers } from "@/data/users";
import { readJson, writeJson } from "@/lib/storage";
import type { DemoUser, Role, SessionUser } from "@/types";

const USERS_KEY = "gather.users";

function getExtraUsers(): DemoUser[] {
  return readJson<DemoUser[]>(USERS_KEY, []);
}

export function getAllUsers(): DemoUser[] {
  const extra = getExtraUsers();
  const emails = new Set(demoUsers.map((u) => u.email.toLowerCase()));
  return [...demoUsers, ...extra.filter((u) => !emails.has(u.email.toLowerCase()))];
}

export function findUser(email: string, password: string) {
  return getAllUsers().find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
}

export function findUserById(id: string) {
  return getAllUsers().find((u) => u.id === id);
}

export function signupUser(input: {
  name: string;
  email: string;
  password: string;
  role: Role;
}): { ok: true; user: SessionUser } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  if (getAllUsers().some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "An account with this email already exists" };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters" };
  }

  const user: DemoUser = {
    id: `user_${Date.now()}`,
    name: input.name.trim(),
    email,
    password: input.password,
    role: input.role,
  };

  writeJson(USERS_KEY, [...getExtraUsers(), user]);

  return {
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
