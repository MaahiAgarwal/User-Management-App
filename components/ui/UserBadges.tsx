import type { UserRole, UserStatus } from "@/lib/users";

export function RoleBadge({ role }: { role: UserRole }) {
  const styles: Record<UserRole, string> = {
    Admin: "bg-very-light-green text-slate-900 ring-slate-200",
    Editor: "bg-soft-blue text-slate-900 ring-slate-200",
    Viewer: "bg-white text-slate-800 ring-slate-600/20",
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
      ? "bg-very-light-green text-slate-900 ring-slate-200"
      : "bg-soft-blue text-slate-900 ring-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles}`}
    >
      {status}
    </span>
  );
}
