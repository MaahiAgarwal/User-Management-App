import Link from "next/link";
import UserForm from "../UserForm";

export default function NewUserPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <Link
            href="/users"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back to Users
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Add New User
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Creates a new user record via POST /api/users.
          </p>
        </div>

        <UserForm mode="create" />
      </main>
    </div>
  );
}