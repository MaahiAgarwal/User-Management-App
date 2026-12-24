"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { User, UserRole, UserStatus } from "@/lib/users";
import { RoleBadge, StatusBadge } from "@/components/ui/UserBadges";
import PageHeader from "@/components/ui/PageHeader";
import UserForm from "../forms/UserForm";
import DeleteUserButton from "../[id]/actions/DeleteUserButton";

type RoleFilter = "All" | UserRole;
type StatusFilter = "All" | UserStatus;

const ROLE_FILTERS: RoleFilter[] = ["All", "Admin", "Editor", "Viewer"];
const STATUS_FILTERS: StatusFilter[] = ["All", "Active", "Inactive"];

interface UsersDirectoryClientProps {
  users: User[];
  currentPage: number;
  pageSize: number;
  initialRole: RoleFilter;
  initialStatus: StatusFilter;
}

export default function UsersDirectoryClient({
  users,
  currentPage,
  pageSize,
  initialRole,
  initialStatus,
}: UsersDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>(initialRole);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialStatus);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilters =
    Boolean(normalizedQuery) || roleFilter !== "All" || statusFilter !== "All";

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesRole = roleFilter === "All" || user.role === roleFilter;
      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;
      const matchesQuery =
        !normalizedQuery ||
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery) ||
        user.role.toLowerCase().includes(normalizedQuery);

      return matchesRole && matchesStatus && matchesQuery;
    });
  }, [users, roleFilter, statusFilter, normalizedQuery]);

  const activeList = hasActiveFilters ? filteredUsers : users;
  const totalPages = Math.max(1, Math.ceil(activeList.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedUsers = activeList.slice(startIndex, startIndex + pageSize);

  function handleResetFilters() {
    setSearchQuery("");
    setRoleFilter("All");
    setStatusFilter("All");
  }

  function getPageHref(page: number) {
    const params = new URLSearchParams({ page: String(page) });
    if (roleFilter !== "All") params.set("role", roleFilter);
    if (statusFilter !== "All") params.set("status", statusFilter);
    return `/users?${params.toString()}`;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Directory"
          title="Users"
          description={`View team accounts (${users.length} total) and manage any profile.`}
          actions={
            <>
              <Link
                href="/dashboard"
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:flex-none"
              >
                Back to Dashboard
              </Link>
              <button
                type="button"
                aria-expanded={isAddFormOpen}
                onClick={() => {
                  setIsAddFormOpen((isOpen) => !isOpen);
                  setEditingUserId(null);
                }}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:flex-none"
              >
                {isAddFormOpen ? "Close Add Form" : "+ Add User"}
              </button>
            </>
          }
        />

        {isAddFormOpen && (
          <section aria-label="Add user" className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                Add a user
              </h2>
              <Link
                href="/users/new"
                className="text-sm font-semibold text-accent-ink hover:text-slate-900"
              >
                Open full-page form
              </Link>
            </div>
            <UserForm
              mode="create"
              onSaved={() => setIsAddFormOpen(false)}
              onCancel={() => setIsAddFormOpen(false)}
            />
          </section>
        )}

        <section aria-label="Users list" className="mt-8 space-y-4">
      {/* Search + Role & Status Filter Controls */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <label htmlFor="user-search" className="sr-only">
              Search users
            </label>
            <input
              id="user-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or role..."
              className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-xs text-slate-500 sm:justify-end">
            <span>
              Showing{" "}
              <strong className="font-semibold text-slate-800">
                {paginatedUsers.length}
              </strong>{" "}
              of{" "}
              <strong className="font-semibold text-slate-800">
                {activeList.length}
              </strong>{" "}
              {hasActiveFilters ? "filtered users" : "users"}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Role & Status Filter Buttons */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by role">
            <span className="mr-1 text-xs font-medium text-slate-500">Role:</span>
            {ROLE_FILTERS.map((role) => {
              const isSelected = roleFilter === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    isSelected
                      ? "bg-very-light-red text-slate-900 shadow-2xs"
                      : "border border-slate-200 bg-very-light-green text-slate-900 hover:bg-very-light-green/70"
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
            <span className="mr-1 text-xs font-medium text-slate-500">Status:</span>
            {STATUS_FILTERS.map((status) => {
              const isSelected = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    isSelected
                      ? "bg-very-light-red text-slate-900 shadow-2xs"
                      : "border border-slate-200 bg-very-light-green text-slate-900 hover:bg-very-light-green/70"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* User Rows */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        {paginatedUsers.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No users match the current search or filter selection.
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {paginatedUsers.map((user) => {
              const isEditing = editingUserId === user.id;

              return (
                <li
                  key={user.id}
                  className="p-5 transition hover:bg-slate-50/80"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                        <Link
                          href={`/users/${user.id}`}
                          className="truncate text-base font-semibold text-slate-900 hover:text-accent-ink"
                        >
                          {user.name}
                        </Link>
                        <RoleBadge role={user.role} />
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <StatusBadge status={user.status} />
                      <Link
                        href={`/users/${user.id}`}
                        className="rounded-lg px-2 py-1 text-sm font-semibold text-accent-ink hover:bg-very-light-green hover:text-slate-900"
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isEditing}
                        onClick={() => {
                          setIsAddFormOpen(false);
                          setEditingUserId(isEditing ? null : user.id);
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                      >
                        {isEditing ? "Close Edit" : "Edit"}
                      </button>
                      <DeleteUserButton
                        userId={user.id}
                        userName={user.name}
                        onDeleted={() =>
                          setEditingUserId((current) =>
                            current === user.id ? null : current
                          )
                        }
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          Edit {user.name}
                        </h3>
                        <Link
                          href={`/users/${user.id}/edit`}
                          className="text-sm font-semibold text-accent-ink hover:text-slate-900"
                        >
                          Open full-page editor
                        </Link>
                      </div>
                      <UserForm
                        key={user.id}
                        mode="edit"
                        initialUser={user}
                        onSaved={() => setEditingUserId(null)}
                        onCancel={() => setEditingUserId(null)}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Pagination Controls using ?page= searchParams */}
      <nav
        aria-label="Pagination"
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-xs text-slate-500">
          Page <span className="font-semibold text-slate-800">{safePage}</span> of{" "}
          <span className="font-semibold text-slate-800">{totalPages}</span>
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {safePage > 1 ? (
            <Link
              href={getPageHref(safePage - 1)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              ← Previous
            </Link>
          ) : (
            <span className="cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-400">
              ← Previous
            </span>
          )}

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            const isCurrent = pageNum === safePage;

            return (
              <Link
                key={pageNum}
                href={getPageHref(pageNum)}
                aria-current={isCurrent ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  isCurrent
                    ? "bg-very-light-red text-slate-900"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {pageNum}
              </Link>
            );
          })}

          {safePage < totalPages ? (
            <Link
              href={getPageHref(safePage + 1)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Next →
            </Link>
          ) : (
            <span className="cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-400">
              Next →
            </span>
          )}
        </div>
      </nav>
        </section>
      </main>
    </div>
  );
}