"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { User, UserRole, UserStatus } from "@/lib/users";
import ConfirmModal from "@/components/ui/ConfirmModal";

interface UserFormProps {
  mode: "create" | "edit";
  initialUser?: User;
  onSaved?: () => void;
  onCancel?: () => void;
}

export default function UserForm({
  mode,
  initialUser,
  onSaved,
  onCancel,
}: UserFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialUser?.name ?? "");
  const [email, setEmail] = useState(initialUser?.email ?? "");
  const [role, setRole] = useState<UserRole>(initialUser?.role ?? "Viewer");
  const [status, setStatus] = useState<UserStatus>(initialUser?.status ?? "Active");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleOpenConfirm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setConfirmError(null);

    if (!name.trim() || !email.trim()) {
      setFormError("Please fill in both name and email.");
      return;
    }

    setConfirmOpen(true);
  }

  async function handleConfirmedSave() {
    setSubmitting(true);
    setConfirmError(null);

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
        setConfirmError(data.error || "Failed to save user.");
        setSubmitting(false);
        return;
      }

      setConfirmOpen(false);
      if (onSaved) {
        onSaved();
        router.refresh();
        return;
      }

      router.push(mode === "create" ? "/users" : `/users/${initialUser?.id}`);
      router.refresh();
    } catch {
      setConfirmError("Network error while saving user.");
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
        {formError && (
          <div className="rounded-lg border border-very-light-red bg-very-light-red px-4 py-3 text-sm text-accent-ink">
            {formError}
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

        <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={() => (onCancel ? onCancel() : router.back())}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-very-light-red px-4 py-2 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green disabled:opacity-50"
          >
            {isCreate ? "Create User" : "Save Changes"}
          </button>
        </div>
      </form>

      <ConfirmModal
        open={confirmOpen}
        title={isCreate ? "Add New User?" : "Save User Changes?"}
        description={
          isCreate
            ? `Are you sure you want to add ${name.trim()} (${role}, ${status}) as a new user?`
            : `Are you sure you want to update the details for ${name.trim()}?`
        }
        confirmLabel={
          submitting
            ? "Saving..."
            : isCreate
              ? "Confirm Add"
              : "Confirm Save"
        }
        variant="primary"
        loading={submitting}
        error={confirmError}
        onConfirm={handleConfirmedSave}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}