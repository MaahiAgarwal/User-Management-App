import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import UserForm from "../UserForm";

export const metadata: Metadata = {
  title: "Add New User",
  description: "Create a new user account with role and status settings.",
};

export default function NewUserPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="mb-6 space-y-3">
          <Link
            href="/users"
            className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back to Users
          </Link>

          <PageHeader
            eyebrow="Users"
            title="Add New User"
            description="Creates a new user record via POST /api/users."
          />
        </div>

        <UserForm mode="create" />
      </main>
    </div>
  );
}