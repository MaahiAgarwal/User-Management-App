import { NextRequest, NextResponse } from "next/server";
import {
  deleteUser,
  getUserById,
  updateUser,
  type UserRole,
  type UserStatus,
} from "@/lib/users";

const VALID_ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];
const VALID_STATUSES: UserStatus[] = ["Active", "Inactive"];

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json(user, { status: 200 });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();

    const patchData: {
      name?: string;
      email?: string;
      role?: UserRole;
      status?: UserStatus;
    } = {};

    if (body.name !== undefined) {
      if (typeof body.name !== "string" || !body.name.trim()) {
        return NextResponse.json({ error: "Name cannot be empty." }, { status: 400 });
      }
      patchData.name = body.name.trim();
    }

    if (body.email !== undefined) {
      if (typeof body.email !== "string" || !body.email.trim()) {
        return NextResponse.json({ error: "Email cannot be empty." }, { status: 400 });
      }
      patchData.email = body.email.trim();
    }

    if (body.role !== undefined) {
      if (!VALID_ROLES.includes(body.role)) {
        return NextResponse.json({ error: "Invalid role." }, { status: 400 });
      }
      patchData.role = body.role;
    }

    if (body.status !== undefined) {
      if (!VALID_STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status." }, { status: 400 });
      }
      patchData.status = body.status;
    }

    const updated = await updateUser(id, patchData);
    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const role = VALID_ROLES.includes(body.role) ? (body.role as UserRole) : null;
    const status = VALID_STATUSES.includes(body.status)
      ? (body.status as UserStatus)
      : null;

    if (!name || !email || !role || !status) {
      return NextResponse.json(
        { error: "PUT requires name, email, valid role, and valid status." },
        { status: 400 }
      );
    }

    const updated = await updateUser(id, { name, email, role, status });
    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const deleted = await deleteUser(id);

  if (!deleted) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id }, { status: 200 });
}