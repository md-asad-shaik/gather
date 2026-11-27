"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { Role } from "@/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = signup({
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      password: String(fd.get("password") || ""),
      role: (String(fd.get("role") || "USER") as Role) || "USER",
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push(result.user.role === "ORGANIZER" ? "/dashboard" : "/events");
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        Create account
      </h1>
      <p className="mt-2 text-sm text-muted">
        Accounts are stored in your browser for this demo.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <Input label="Name" name="name" required autoComplete="name" />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Input
          label="Password"
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
        />
        <Select
          label="I want to"
          name="role"
          defaultValue="USER"
          options={[
            { value: "USER", label: "Book tickets" },
            { value: "ORGANIZER", label: "Host events" },
          ]}
        />
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" size="lg">
          Sign up
        </Button>
      </form>
      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
