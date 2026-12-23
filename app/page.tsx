import Link from "next/link";
import { getUsers } from "@/lib/users";

export default async function DashboardPage() {
  const users = await getUsers();
  const activeCount = users.filter((u) => u.status === "Active").length;
  const inactiveCount = users.length - activeCount;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Overview
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              User Management Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Monitor account counts and jump straight into user records.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/users"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Manage Users
            </Link>
          </div>
        </div>

        {/* Stat Cards */}
        <section aria-label="User summary metrics" className="mt-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Total Users</span>
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                {users.length}
              </p>
              <p className="mt-2 text-xs text-slate-500">All registered team accounts</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Active Users</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-emerald-700">
                {activeCount}
              </p>
              <p className="mt-2 text-xs text-slate-500">Currently enabled for access</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Inactive Users</span>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-amber-700">
                {inactiveCount}
              </p>
              <p className="mt-2 text-xs text-slate-500">Paused or pending activation</p>
            </div>
          </div>
        </section>

        {/* Quick Navigation Panel */}
        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Directory & Profiles</h2>
              <p className="text-sm text-slate-600">
                Browse all users, inspect roles, or open an individual profile.
              </p>
            </div>
            <Link
              href="/users"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Open user list →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}