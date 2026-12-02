import {AdminUsersResponse } from './user_types';
import AdminUsersTable from './admin_user_list_table';
export default function AdminUsersListIndex({ adminUsersData }: { adminUsersData: AdminUsersResponse }) {
    console.log('Admin Users Data:', adminUsersData); 



    return(
        <div>
            <h1>List of Admin Users</h1>
            <AdminUsersTable adminUsers={adminUsersData.data} />
        </div>
    )
}