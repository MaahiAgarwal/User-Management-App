import type { Metadata } from "next";
import Link from "next/link";
import { getUsers, type UserRole } from "@/lib/users";
import PageHeader from "@/components/ui/PageHeader";
import UsersDirectoryClient from "./UsersDirectoryClient";

const PAGE_SIZE = 3;
const VALID_ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];

export const metadata: Metadata = {
  title: "Users Directory",
  description: "Search, filter, and paginate user accounts.",
};

interface UsersPageProps {
  searchParams: Promise<{ page?: string | string[]; role?: string | string[] }>;
}

export default async function UsersPage({ searchParams }: UsersPageProps) {
  const resolvedParams = await searchParams;

  const rawPage = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;
  const parsedPage = Number.parseInt(rawPage ?? "1", 10);
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const rawRole = Array.isArray(resolvedParams.role)
    ? resolvedParams.role[0]
    : resolvedParams.role;
  const initialRole: UserRole | "All" =
    rawRole && VALID_ROLES.includes(rawRole as UserRole)
      ? (rawRole as UserRole)
      : "All";

  const users = await getUsers();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Directory"
          title="Users"
          description={`View team accounts (${users.length} total) and open any profile for details.`}
          actions={
            <>
              <Link
                href="/"
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:flex-none"
              >
                Back to Dashboard
              </Link>
              <Link
                href="/users/new"
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:flex-none"
              >
                + Add User
              </Link>
            </>
          }
        />

        <UsersDirectoryClient
          users={users}
          currentPage={currentPage}
          pageSize={PAGE_SIZE}
        />
      </main>
    </div>
  );
}