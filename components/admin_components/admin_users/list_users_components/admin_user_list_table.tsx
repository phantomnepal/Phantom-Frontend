
import { AdminUser } from "./user_types";

export default function AdminUsersTable({
  adminUsers,
}: {
  adminUsers: AdminUser[];
}) {
  return (
    <div className="w-full space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Admin Users
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage and view all registered admin users.
        </p>
      </div>

      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full min-w-[500px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--primary-background)]/80 rounded-tl-xl  text-white">
              <th className="w-20 px-6 py-4 text-center font-semibold">
                S.N.
              </th>
              <th className="border border-gray-400 px-6 py-4 text-left font-semibold">
                Email Address
              </th>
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
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={2}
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
        <span className="font-semibold text-gray-800">
          {adminUsers.length}
        </span>
      </p>
    </div>
  );
}
