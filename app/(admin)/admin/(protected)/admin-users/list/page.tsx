
import apiBff from "@/lib/axios/axois-bff-server";
import { cookies } from "next/headers";

import AdminUsersListIndex from "@/components/admin_components/admin_users/list_users_components";

export default async function AdminUsersListPage() {
 

  // 3. Forward the cookie to your Next.js BFF
  const response = await apiBff.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/backend/admin/users/`,
  );

  const adminUsersData = response.data;

  return (
    <div>
      <AdminUsersListIndex adminUsersData={adminUsersData} />
    </div>
  );
}
