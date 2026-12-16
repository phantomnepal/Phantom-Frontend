"use client";
import { AdminUser } from "./user_types";
import { useRouter } from "next/navigation";
export default function AdminUsersTable({
  adminUsers,
}: {
  adminUsers: AdminUser[];
}) {
  const router = useRouter()
  const handleEdit=(id:number)=>{
    router.push(`/admin/admin-users/edit/${id}`)
  }
  const handleDelete=()=>{
    console.log("Delete button clicked");
  }
  const addUsers=()=>{
    router.push('/admin/admin-users/add')
  }
  return (
    <div className="w-full">
      <div className="flex justify-between mb-2">
        <h1 className="text-2xl font-semibold text-gray-800">
          Admin Users
        </h1>

        <button onClick={addUsers} className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-white text-xs font-semibold hover:bg-blue-600">+ Add Users</button>
       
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
              <th>
                Edit Users
              </th>
              <th>
                Delete Users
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
                  <td className="border border-gray-200 px-6 py-4 text-gray-600">
                    <button onClick={()=>handleEdit(user.admin_user_id)
                    } className="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
                      Edit
                    </button>
                  </td>
                  <td className="border border-gray-200 px-6 py-4 text-gray-600">
                    <button onClick={handleDelete} className="cursor-pointer rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600">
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
        <span className="font-semibold text-gray-800">
          {adminUsers.length}
        </span>
      </p>
    </div>
  );
}
