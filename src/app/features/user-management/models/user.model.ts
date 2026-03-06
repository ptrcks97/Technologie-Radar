import {UserRole} from './user-role';

export interface User {
  id?: string;
  username: string;
  email: string;
  role: UserRole;
  password?: string;
}
