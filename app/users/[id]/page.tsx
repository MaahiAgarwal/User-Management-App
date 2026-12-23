import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserById } from "@/lib/users";

interface UserDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailsPage({ params }: UserDetailsPageProps) {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="mb-6">
        <Link
          href="/users"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to Users
        </Link>
      </div>

      <div className="rounded-lg border border-slate-200 p-6">
        <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
        <dl className="mt-4 space-y-2 text-sm">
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
    </main>
  );
}