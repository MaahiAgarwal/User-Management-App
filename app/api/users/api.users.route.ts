import { NextRequest, NextResponse } from "next/server";
import {
  createUser,
  getUsers,
  type UserRole,
  type UserStatus,
} from "@/lib/users";

const VALID_ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];
const VALID_STATUSES: UserStatus[] = ["Active", "Inactive"];

export async function GET() {
  const users = await getUsers();
  return NextResponse.json(users, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const role = VALID_ROLES.includes(body.role) ? (body.role as UserRole) : null;
    const status = VALID_STATUSES.includes(body.status)
      ? (body.status as UserStatus)
      : null;

    if (!name || !email || !role || !status) {
      return NextResponse.json(
        { error: "Name, email, valid role, and valid status are required." },
        { status: 400 }
      );
    }

    const created = await createUser({ name, email, role, status });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }
}