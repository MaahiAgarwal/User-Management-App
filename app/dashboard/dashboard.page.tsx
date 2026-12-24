import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { RoleBadge, StatusBadge } from "@/components/ui/UserBadges";
import { getUsers, type UserRole } from "@/lib/users";

const ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];
const SIDEBAR_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/users", label: "Users" },
  { href: "/faqs", label: "FAQs" },
  { href: "/dashboard", label: "Dashboard" },
] as const;

export default async function DashboardPage() {
  const users = await getUsers();

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  const roleCounts: Record<UserRole, number> = {
    Admin: users.filter((user) => user.role === "Admin").length,
    Editor: users.filter((user) => user.role === "Editor").length,
    Viewer: users.filter((user) => user.role === "Viewer").length,
  };

  const recentUsers = users.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          title="User Management Dashboard"
          description="Monitor account status totals, role distribution, and recent team members."
          actions={
            <>
              <Link
                href="/users"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                View Directory
              </Link>
              <Link
                href="/users/new"
                className="inline-flex items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                + Add User
              </Link>
            </>
          }
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Navigate
            </h2>
            <nav aria-label="Dashboard sidebar" className="mt-3 space-y-1">
              {SIDEBAR_LINKS.map((item) => {
                const isCurrent = item.href === "/dashboard";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isCurrent
                        ? "bg-very-light-red text-slate-900 shadow-xs"
                        : "text-slate-700 hover:bg-very-light-green hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick action
              </h3>
              <Link
                href="/users/new"
                className="mt-2 flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-accent-ink transition hover:bg-very-light-green hover:text-slate-900"
              >
                + Add User
              </Link>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Filter by role
              </h3>
              <ul className="mt-2 space-y-1">
                {ROLES.map((role) => (
                  <li key={role}>
                    <Link
                      href={`/users?role=${role}`}
                      className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition hover:bg-slate-50"
                    >
                      <RoleBadge role={role} />
                      <span className="text-sm font-medium text-slate-600">
                        {roleCounts[role]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="min-w-0 space-y-8 lg:col-span-9">
            {/* Primary User & Status Metrics */}
            <section
              aria-label="User status summary"
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Users
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {totalUsers}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  All registered accounts in store
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Active Users
                  </p>
                  <StatusBadge status="Active" />
                </div>
                <p className="mt-2 text-3xl font-bold tracking-tight text-accent-ink">
                  {activeUsers}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Accounts with active access
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Inactive Users
                  </p>
                  <StatusBadge status="Inactive" />
                </div>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {inactiveUsers}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Paused or suspended accounts
                </p>
              </div>
            </section>

            {/* Role Breakdown & Recent Accounts */}
            <section
              aria-label="Role breakdown and recent accounts"
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
                <h2 className="text-base font-semibold text-slate-900">
                  Role Breakdown
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Click a role to filter the directory.
                </p>

                <ul className="mt-4 divide-y divide-slate-200">
                  {ROLES.map((role) => (
                    <li key={role} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/users?role=${role}`}
                        className="flex items-center justify-between rounded-lg transition hover:bg-slate-50"
                      >
                        <RoleBadge role={role} />
                        <span className="text-sm font-semibold text-slate-900">
                          {roleCounts[role]}{" "}
                          <span className="font-normal text-slate-500">
                            {roleCounts[role] === 1 ? "user" : "users"} →
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-7">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      Recent Accounts
                    </h2>
                    <p className="text-xs text-slate-500">
                      Quick access to user profiles and details.
                    </p>
                  </div>
                  <Link
                    href="/users"
                    className="text-xs font-semibold text-accent-ink hover:text-slate-900"
                  >
                    See all →
                  </Link>
                </div>

                {recentUsers.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No users found. Add a user to get started.
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {recentUsers.map((user) => (
                      <li
                        key={user.id}
                        className="flex flex-col gap-2.5 px-5 py-3.5 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/users/${user.id}`}
                            className="truncate text-sm font-semibold text-slate-900 hover:text-accent-ink"
                          >
                            {user.name}
                          </Link>
                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                          <RoleBadge role={user.role} />
                          <StatusBadge status={user.status} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}