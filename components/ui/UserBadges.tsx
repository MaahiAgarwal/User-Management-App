import type { UserRole, UserStatus } from "@/lib/users";

export function RoleBadge({ role }: { role: UserRole }) {
  const styles: Record<UserRole, string> = {
    Admin: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
    Editor: "bg-blue-50 text-blue-700 ring-blue-600/20",
    Viewer: "bg-slate-100 text-slate-700 ring-slate-600/20",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[role]}`}
    >
      {role}
    </span>
  );
}

export function StatusBadge({ status }: { status: UserStatus }) {
  const styles =
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : "bg-amber-50 text-amber-700 ring-amber-600/20";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}
    >
      {status}
    </span>
  );
}
