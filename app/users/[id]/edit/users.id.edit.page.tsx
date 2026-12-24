import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserById } from "@/lib/users";
import { RoleBadge, StatusBadge } from "@/components/ui/UserBadges";
import UserForm from "../../forms/UserForm";

export interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export async function generateEditUserMetadata({
  params,
}: EditUserPageProps): Promise<Metadata> {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    return {
      title: "User Not Found",
      description: "The requested user record could not be found.",
    };
  }

  return {
    title: `Edit ${user.name}`,
    description: `Update profile details, role (${user.role}), and status for ${user.name}.`,
  };
}

async function EditUserContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    notFound();
  }

  return (
    <>
      {/* Top Bar */}
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href={`/users/${user.id}`}
            className="inline-flex items-center text-sm font-medium text-accent-ink hover:text-slate-900"
          >
            ← Back to Profile
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Edit User Account
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Update profile details, role permissions, or account status for{" "}
            <span className="font-medium text-slate-900">{user.name}</span>.
          </p>
        </div>
      </div>

      {/* Two-Column Split Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Context Card */}
        <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-very-light-green text-base font-bold text-slate-900 ring-1 ring-inset ring-slate-200">
              {user.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-slate-900">
                {user.name}
              </h2>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="text-xs font-medium text-slate-500">Role:</span>
            <RoleBadge role={user.role} />
            <StatusBadge status={user.status} />
          </div>

          <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">User ID</dt>
              <dd className="font-mono font-medium text-slate-800">#{user.id}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Update Method</dt>
              <dd className="font-mono font-medium text-slate-800">PATCH</dd>
            </div>
          </dl>
        </aside>

        {/* Right Form Panel */}
        <div className="lg:col-span-8">
          <UserForm mode="edit" initialUser={user} />
        </div>
      </div>
    </>
  );
}

export default function EditUserPage({ params }: EditUserPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-xs">
              Loading user editor...
            </div>
          }
        >
          <EditUserContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}