"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  if (loading || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted">Loading...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-3xl font-semibold">
        Welcome, {user.name}
      </h1>
      <p className="mt-2 text-sm text-muted">{user.email}</p>

      <button
        onClick={handleLogout}
        className="mt-6 rounded-lg bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark"
      >
        Log out
      </button>
    </main>
  );
}