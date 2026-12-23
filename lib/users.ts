export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive";
}

export const INITIAL_USERS: User[] = [
  { id: "1", name: "Aarav Sharma", email: "aarav@example.com", role: "Admin", status: "Active" },
  { id: "2", name: "Diya Nair", email: "diya@example.com", role: "Editor", status: "Active" },
  { id: "3", name: "Rohan Verma", email: "rohan@example.com", role: "Viewer", status: "Inactive" },
  { id: "4", name: "Ananya Iyer", email: "ananya@example.com", role: "Editor", status: "Active" },
];

export async function getUsers(): Promise<User[]> {
  return INITIAL_USERS;
}

export async function getUserById(id: string): Promise<User | undefined> {
  return INITIAL_USERS.find((user) => user.id === id);
}