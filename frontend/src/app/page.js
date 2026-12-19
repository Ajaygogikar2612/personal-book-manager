"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const FEATURES = [
  {
    title: "Track your reading",
    text: "Mark every book as Want to Read, Reading or Completed, and change it with one click.",
  },
  {
    title: "Organize with tags",
    text: "Add your own tags like Fiction or Productivity, then filter your shelf in seconds.",
  },
  {
    title: "See your progress",
    text: "Your dashboard shows how many books you have, are reading, and have finished.",
  },
];

const SPINES = [
  "h-32 bg-moss",
  "h-44 bg-sand",
  "h-36 bg-moss-dark",
  "h-48 bg-amber-200",
  "h-40 bg-moss",
  "h-28 bg-sand",
  "h-44 bg-moss-dark",
];

export default function LandingPage() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <span className="font-serif text-xl font-semibold">
          Personal Book Manager
        </span>

        <nav className="flex items-center gap-3">
          {loading ? null : user ? (
            <Link
              href="/dashboard"
              className="rounded-lg bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark"
            >
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium transition hover:bg-sand"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-16 pt-12 text-center">
          <h1 className="mx-auto max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Your personal digital bookshelf
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            Keep every book you want to read, are reading, or have finished in
            one calm, organized place.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <Link
              href={user ? "/dashboard" : "/signup"}
              className="rounded-lg bg-moss px-6 py-3 text-sm font-medium text-white transition hover:bg-moss-dark"
            >
              {user ? "Open your bookshelf" : "Get started free"}
            </Link>
            {!user && (
              <Link
                href="/login"
                className="rounded-lg border border-sand px-6 py-3 text-sm font-medium transition hover:bg-sand"
              >
                I have an account
              </Link>
            )}
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-14 flex max-w-md items-end justify-center gap-2 border-b-4 border-sand pb-0"
          >
            {SPINES.map((style, index) => (
              <div
                key={index}
                className={`w-8 rounded-t-md sm:w-10 ${style}`}
              />
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-20 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-sand bg-paper p-6"
            >
              <h3 className="font-serif text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{feature.text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-sand py-6 text-center text-sm text-muted">
        Personal Book Manager
      </footer>
    </div>
  );
}