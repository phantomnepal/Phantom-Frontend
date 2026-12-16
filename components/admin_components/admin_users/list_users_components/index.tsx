import {AdminUsersResponse } from './user_types';
import AdminUsersTable from './admin_user_list_table';
import Container from '@/components/admin_globals/container';
export default function AdminUsersListIndex({ adminUsersData }: { adminUsersData: AdminUsersResponse }) {
    return(
        <Container>
            <AdminUsersTable adminUsers={adminUsersData.data} />
        </Container>
        
    )
}