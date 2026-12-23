export type UserRole = "Admin" | "Editor" | "Viewer";
export type UserStatus = "Active" | "Inactive";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface CreateUserInput {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export type UpdateUserInput = Partial<CreateUserInput>;

const INITIAL_USERS: User[] = [
  { id: "1", name: "Aarav Sharma", email: "aarav@example.com", role: "Admin", status: "Active" },
  { id: "2", name: "Diya Nair", email: "diya@example.com", role: "Editor", status: "Active" },
  { id: "3", name: "Rohan Verma", email: "rohan@example.com", role: "Viewer", status: "Inactive" },
  { id: "4", name: "Ananya Iyer", email: "ananya@example.com", role: "Editor", status: "Active" },
];

const globalForUsers = globalThis as typeof globalThis & {
  __userManagementUsers?: User[];
};

function getStore(): User[] {
  if (!globalForUsers.__userManagementUsers) {
    globalForUsers.__userManagementUsers = [...INITIAL_USERS];
  }
  return globalForUsers.__userManagementUsers;
}

export async function getUsers(): Promise<User[]> {
  return getStore();
}

export async function getUserById(id: string): Promise<User | undefined> {
  return getStore().find((user) => user.id === id);
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const store = getStore();
  const nextId = String(
    store.reduce((max, u) => Math.max(max, Number(u.id) || 0), 0) + 1
  );
  const newUser: User = {
    id: nextId,
    name: input.name.trim(),
    email: input.email.trim(),
    role: input.role,
    status: input.status,
  };
  store.push(newUser);
  return newUser;
}

export async function updateUser(
  id: string,
  input: UpdateUserInput
): Promise<User | null> {
  const store = getStore();
  const index = store.findIndex((user) => user.id === id);
  if (index === -1) return null;

  const current = store[index];
  const updated: User = {
    ...current,
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.email !== undefined ? { email: input.email.trim() } : {}),
    ...(input.role !== undefined ? { role: input.role } : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
  };
  store[index] = updated;
  return updated;
}

export async function deleteUser(id: string): Promise<boolean> {
  const store = getStore();
  const index = store.findIndex((user) => user.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}