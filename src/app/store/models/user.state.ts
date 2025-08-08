import { User } from '../../models/user.model';

/**
 * User state interface for NgRx store
 */
export interface UserState {
  users: User[];
  selectedUser: User | null;
  loading: boolean;
  error: string | null;
  total: number;
  currentPage: number;
  pageSize: number;
  searchLoading: boolean;
  searchError: string | null;
}
