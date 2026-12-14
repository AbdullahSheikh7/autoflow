"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#020208] px-6 text-center text-white">
        <h1 className="text-3xl font-medium">AutoFlow hit an error</h1>
        <p className="max-w-md text-sm text-white/55">
          The application could not render this request. Please try again.
        </p>
        <button
          onClick={reset}
          className="rounded-full bg-[#6D63FB] px-5 py-2.5 text-sm font-medium"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
