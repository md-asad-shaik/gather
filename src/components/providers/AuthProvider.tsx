"use client";

import { ensureSampleBookings } from "@/lib/bookings";
import { getSession, login as doLogin, logout as doLogout, signup as doSignup } from "@/lib/auth";
import type { Role, SessionUser } from "@/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type AuthContextValue = {
  user: SessionUser | null;
  ready: boolean;
  login: (
    email: string,
    password: string,
  ) => { ok: true; user: SessionUser } | { ok: false; error: string };
  signup: (input: {
    name: string;
    email: string;
    password: string;
    role: Role;
  }) => { ok: true; user: SessionUser } | { ok: false; error: string };
  logout: () => void;
  refresh: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setUser(getSession());
  }, []);

  useEffect(() => {
    ensureSampleBookings("user-attendee");
    refresh();
    setReady(true);
  }, [refresh]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      login: (email, password) => {
        const result = doLogin(email, password);
        if (result.ok) setUser(result.user);
        return result;
      },
      signup: (input) => {
        const result = doSignup(input);
        if (result.ok) setUser(result.user);
        return result;
      },
      logout: () => {
        doLogout();
        setUser(null);
      },
      refresh,
    }),
    [user, ready, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
