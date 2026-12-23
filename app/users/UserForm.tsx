"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { User, UserRole, UserStatus } from "@/lib/users";

interface UserFormProps {
  mode: "create" | "edit";
  initialUser?: User;
}

export default function UserForm({ mode, initialUser }: UserFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialUser?.name ?? "");
  const [email, setEmail] = useState(initialUser?.email ?? "");
  const [role, setRole] = useState<UserRole>(initialUser?.role ?? "Viewer");
  const [status, setStatus] = useState<UserStatus>(initialUser?.status ?? "Active");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleOpenConfirm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError("Please fill in both name and email.");
      return;
    }

    setConfirmOpen(true);
  }

  async function handleConfirmedSave() {
    setSubmitting(true);
    setError(null);

    try {
      const url =
        mode === "create" ? "/api/users" : `/api/users/${initialUser?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role,
          status,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Failed to save user.");
        setConfirmOpen(false);
        setSubmitting(false);
        return;
      }

      setConfirmOpen(false);
      router.push(mode === "create" ? "/users" : `/users/${initialUser?.id}`);
      router.refresh();
    } catch {
      setError("Network error while saving user.");
      setConfirmOpen(false);
      setSubmitting(false);
    }
  }

  const isCreate = mode === "create";

  return (
    <>
      <form
        onSubmit={handleOpenConfirm}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Kabir Mehta"
            className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g., kabir@example.com"
            className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-slate-700">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as UserStatus)}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {isCreate ? "Create User" : "Save Changes"}
          </button>
        </div>
      </form>

      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="save-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600 ring-1 ring-inset ring-indigo-600/20">
                ?
              </div>
              <div>
                <h2
                  id="save-confirm-title"
                  className="text-base font-semibold text-slate-900"
                >
                  {isCreate ? "Add New User?" : "Save User Changes?"}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {isCreate
                    ? `Are you sure you want to add ${name.trim()} (${role}, ${status}) as a new user?`
                    : `Are you sure you want to update the details for ${name.trim()}?`}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmedSave}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-50"
              >
                {submitting
                  ? "Saving..."
                  : isCreate
                  ? "Confirm Add"
                  : "Confirm Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}