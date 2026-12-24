import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export default function RootNotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="404 — Not Found"
          title="Page Not Found"
          description="The page you requested could not be found."
          actions={
            <>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Go to Dashboard
              </Link>
              <Link
                href="/users"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Open Directory
              </Link>
            </>
          }
        />

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-sm text-slate-600">
            The address may be mistyped or no longer available. Use the actions
            above to return to a valid route.
          </p>
        </div>
      </main>
    </div>
  );
}