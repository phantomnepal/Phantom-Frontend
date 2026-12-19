"use client";
import api from "@/lib/axios/axios-server";
import { AdminUser } from "./user_types";
import { useRouter } from "next/navigation";
import { useMutation} from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";
import ConfirmationModal from "@/components/admin_globals/confirmation_modal";
export default function AdminUsersTable({
  adminUsers,
}: {
  adminUsers: AdminUser[];
}) {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await api.delete(`/api/backend/admin/delete/${id}/`);
      return response.data;
    },

    onSuccess: () => {
      toast.success("Admin user deleted successfully");

    setShowDeleteModal(false);
    setSelectedUserId(null);

    router.refresh();
    },

    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete admin user");
    },
  });
  const handleEdit = (id: number) => {
    router.push(`/admin/admin-users/edit/${id}`);
  };
  const handleDelete = async (id: number) => {
    deleteMutation.mutate(id);
  };

  const addUsers = () => {
    router.push("/admin/admin-users/add");
  };
  const handleDeleteClick = (id: number) => {
    setSelectedUserId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedUserId === null) return;

    deleteMutation.mutate(selectedUserId);
  };
  const handleCancel = () => {
    setShowDeleteModal(false);
    setSelectedUserId(null);
  };
  return (
    <div className="w-full">
      <div className="flex justify-between mb-2">
        <h1 className="text-2xl font-semibold text-gray-800">Admin Users</h1>

        <button
          onClick={addUsers}
          className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-white text-xs font-semibold hover:bg-blue-600"
        >
          + Add Users
        </button>
      </div>
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full min-w-[500px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--primary-background)]/80 rounded-tl-xl  text-white">
              <th className="w-20 px-6 py-4 text-center font-semibold">S.N.</th>
              <th className="border border-gray-400 px-6 py-4 text-left font-semibold">
                Email Address
              </th>
              <th>Edit Users</th>
              <th>Delete Users</th>
            </tr>
          </thead>

          <tbody>
            {adminUsers.length > 0 ? (
              adminUsers.map((user, index) => (
                <tr
                  key={user.admin_user_id}
                  className={`transition-colors hover:bg-blue-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="border border-gray-200 px-6 py-4 text-center font-medium text-gray-700">
                    {index + 1}
                  </td>

                  <td className="border border-gray-200 px-6 py-4 text-gray-600">
                    {user.email}
                  </td>
                  <td className="border border-gray-200 px-6 py-4 text-gray-600">
                    <button
                      onClick={() => handleEdit(user.admin_user_id)}
                      className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </td>
                  <td className="border border-gray-200 px-6 py-4 text-gray-600">
                    <button
                      onClick={() => handleDeleteClick(user.admin_user_id)}
                      className="cursor-pointer rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="border border-gray-200 px-6 py-8 text-center text-gray-500"
                >
                  No admin users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-500">
        Total Admin Users:{" "}
        <span className="font-semibold text-gray-800">{adminUsers.length}</span>
      </p>
      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        title="Delete Admin User"
        message="Are you sure you want to delete this admin user? This action cannot be undone."
        confirmText="Yes, Delete"
        isLoading={deleteMutation.isPending}
        onCancel={handleCancel}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
