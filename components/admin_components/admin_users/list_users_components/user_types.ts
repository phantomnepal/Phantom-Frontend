
export interface AdminUser {
  admin_user_id: number;
  email: string;
  password_hash: string;
}
export interface AdminUsersResponse {
  status: string;
  data: AdminUser[];
}