import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RoleBadge, StatusBadge } from "@/components/ui/UserBadges";
import { getUsers, type UserRole } from "@/lib/users";

const ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];

export default async function HomePage() {
  const users = await getUsers();
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const inactiveUsers = users.length - activeUsers;

  const roleCounts: Record<UserRole, number> = {
    Admin: users.filter((user) => user.role === "Admin").length,
    Editor: users.filter((user) => user.role === "Editor").length,
    Viewer: users.filter((user) => user.role === "Viewer").length,
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Welcome"
          title="User Management"
          description="A clear overview of your team accounts, with quick access to the tools you use most."
          actions={
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Open Dashboard
            </Link>
          }
        />

        <section
          aria-label="Account summary"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-very-light-red"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Users
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {users.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">View the full dashboard →</p>
          </Link>

          <Link
            href="/users?status=Active"
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-very-light-green"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Users
              </p>
              <StatusBadge status="Active" />
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight text-accent-ink">
              {activeUsers}
            </p>
            <p className="mt-1 text-xs text-slate-500">Browse active accounts →</p>
          </Link>

          <Link
            href="/users?status=Inactive"
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-very-light-green"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Inactive Users
              </p>
              <StatusBadge status="Inactive" />
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {inactiveUsers}
            </p>
            <p className="mt-1 text-xs text-slate-500">Browse inactive accounts →</p>
          </Link>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Browse by role
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Open the directory with a role filter already selected.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ROLES.map((role) => (
                <Link
                  key={role}
                  href={`/users?role=${role}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 transition hover:bg-slate-50"
                >
                  <RoleBadge role={role} />
                  <span className="text-sm font-medium text-slate-700">
                    {roleCounts[role]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
