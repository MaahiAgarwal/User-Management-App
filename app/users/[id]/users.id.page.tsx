import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserById } from "@/lib/users";
import DeleteUserButton from "./actions/DeleteUserButton";

export interface UserDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateUserMetadata({
  params,
}: UserDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    return {
      title: "User Not Found",
      description: "The requested user record could not be found.",
    };
  }

  return {
    title: `${user.name} (${user.role})`,
    description: `Account details and status for ${user.name} (${user.email}).`,
  };
}

async function UserDetailsContent({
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
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/users"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to Users
        </Link>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/users/${user.id}/edit`}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50"
          >
            Edit User
          </Link>
          <DeleteUserButton userId={user.id} userName={user.name} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
        <dl className="mt-4 space-y-2.5 text-sm">
          <div>
            <dt className="inline font-medium text-slate-500">ID: </dt>
            <dd className="inline text-slate-900">{user.id}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-slate-500">Email: </dt>
            <dd className="inline text-slate-900">{user.email}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-slate-500">Role: </dt>
            <dd className="inline text-slate-900">{user.role}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-slate-500">Status: </dt>
            <dd className="inline text-slate-900">{user.status}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}

export default function UserDetailsPage({ params }: UserDetailsPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-xs">
              Loading user profile...
            </div>
          }
        >
          <UserDetailsContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}