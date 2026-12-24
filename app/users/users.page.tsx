import {
  getUsers,
  type UserRole,
  type UserStatus,
} from "@/lib/users";
import UsersDirectoryClient from "./directory/UsersDirectoryClient";

const PAGE_SIZE = 3;
const VALID_ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];
const VALID_STATUSES: UserStatus[] = ["Active", "Inactive"];

interface UsersPageProps {
  searchParams: Promise<{
    page?: string | string[];
    role?: string | string[];
    status?: string | string[];
  }>;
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

  const rawStatus = Array.isArray(resolvedParams.status)
    ? resolvedParams.status[0]
    : resolvedParams.status;
  const initialStatus: UserStatus | "All" =
    rawStatus && VALID_STATUSES.includes(rawStatus as UserStatus)
      ? (rawStatus as UserStatus)
      : "All";

  const users = await getUsers();

  return (
    <UsersDirectoryClient
      users={users}
      currentPage={currentPage}
      pageSize={PAGE_SIZE}
      initialRole={initialRole}
      initialStatus={initialStatus}
    />
  );
}