"use client";

import { useEffect } from "react";
import Link from "next/link";

interface UsersErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UsersError({ error, reset }: UsersErrorProps) {
  useEffect(() => {
    console.error("Users route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="w-full rounded-xl border border-very-light-red bg-white p-8 shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-very-light-red text-lg font-bold text-accent-ink ring-1 ring-inset ring-slate-200">
            !
          </div>

          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Something went wrong loading users
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {error.message || "An unexpected error occurred while rendering this section."}
          </p>

          {error.digest && (
            <p className="mt-2 font-mono text-xs text-slate-400">
              Error ID: {error.digest}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-lg bg-very-light-red px-4 py-2 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}