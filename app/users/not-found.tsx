import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

export default function UsersNotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="404 — Not Found"
          title="User Not Found"
          description="The requested user account does not exist or may have been removed."
          actions={
            <>
              <Link
                href="/users"
                className="inline-flex items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Browse Users
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Back to Dashboard
              </Link>
            </>
          }
        />

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-sm text-slate-600">
            Check the user ID in the URL or return to the directory to search
            active and inactive accounts.
          </p>
          <div className="mt-4">
            <Link
              href="/users/new"
              className="text-sm font-semibold text-accent-ink hover:text-slate-900"
            >
              + Create a new user instead →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
