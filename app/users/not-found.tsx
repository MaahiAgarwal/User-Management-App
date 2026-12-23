import Link from "next/link";

export default function UsersNotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="w-full rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            404 — Not Found
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            User record not found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The user profile you are looking for may have been removed or the URL is incorrect.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/users"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700"
            >
              Browse All Users
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}