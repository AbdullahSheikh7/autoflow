"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#020208] px-6 text-center text-white">
      <p className="text-sm font-medium tracking-wide text-[#8f87ff] uppercase">
        Something went wrong
      </p>
      <h1 className="text-3xl font-medium">This page could not load</h1>
      <p className="max-w-md text-sm text-white/55">
        Try again. If the problem continues, contact support with the time it
        happened and what you were doing.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-[#6D63FB] px-5 py-2.5 text-sm font-medium"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
