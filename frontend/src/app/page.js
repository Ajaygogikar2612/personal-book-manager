"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Checking backend...");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/`)
      .then((res) => res.text())
      .then((text) => setMessage(text))
      .catch(() => setMessage("Could not reach the backend"));
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-sand bg-paper p-8 text-center shadow-sm">
        <h1 className="font-serif text-3xl font-semibold">
          Personal Book Manager
        </h1>
        <p className="mt-3 text-sm text-muted">{message}</p>
        <button className="mt-6 rounded-lg bg-moss px-5 py-2.5 text-sm font-medium text-white transition hover:bg-moss-dark">
          Sample button
        </button>
      </div>
    </main>
  );
}