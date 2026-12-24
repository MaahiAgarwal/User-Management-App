"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ui/ConfirmModal";

interface DeleteUserButtonProps {
  userId: string;
  userName: string;
  onDeleted?: () => void;
}

export default function DeleteUserButton({
  userId,
  userName,
  onDeleted,
}: DeleteUserButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleConfirmDelete() {
    setDeleting(true);
    setError(null);

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Failed to delete user.");
        setDeleting(false);
        return;
      }

      setIsOpen(false);
      if (onDeleted) {
        onDeleted();
        router.refresh();
        return;
      }

      router.push("/users");
      router.refresh();
    } catch {
      setError("Network error while deleting user.");
      setDeleting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError(null);
          setIsOpen(true);
        }}
        className="rounded-lg border border-very-light-red bg-very-light-red px-4 py-2 text-sm font-medium text-accent-ink transition hover:bg-very-light-red/70 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Delete User
      </button>

      <ConfirmModal
        open={isOpen}
        title={`Delete ${userName}?`}
        description={`This action permanently removes ${userName} from the user list. This cannot be undone.`}
        confirmLabel={deleting ? "Deleting..." : "Confirm Delete"}
        variant="danger"
        loading={deleting}
        error={error}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
}