import { createAction, props } from '@ngrx/store';
import { User } from '../../models/user.model';

/**
 * Load Users Actions
 */
export const loadUsers = createAction(
  '[User] Load Users',
  props<{ page: number; pageSize: number }>()
);

export const loadUsersSuccess = createAction(
  '[User] Load Users Success',
  props<{ users: User[]; total: number; page: number; pageSize: number }>()
);

export const loadUsersFailure = createAction(
  '[User] Load Users Failure',
  props<{ error: string }>()
);

/**
 * Load User Details Actions
 */
export const loadUserDetails = createAction(
  '[User] Load User Details',
  props<{ userId: number }>()
);

export const loadUserDetailsSuccess = createAction(
  '[User] Load User Details Success',
  props<{ user: User }>()
);

export const loadUserDetailsFailure = createAction(
  '[User] Load User Details Failure',
  props<{ error: string }>()
);

/**
 * Search Actions
 */
export const searchUserById = createAction(
  '[User] Search User By ID',
  props<{ userId: number }>()
);

export const searchUserByIdSuccess = createAction(
  '[User] Search User By ID Success',
  props<{ user: User }>()
);

export const searchUserByIdFailure = createAction(
  '[User] Search User By ID Failure',
  props<{ error: string }>()
);

export const clearSearch = createAction('[User] Clear Search');

/**
 * UI State Actions
 */
export const setLoading = createAction(
  '[User] Set Loading',
  props<{ loading: boolean }>()
);

export const setSelectedUser = createAction(
  '[User] Set Selected User',
  props<{ user: User | null }>()
);

export const clearSelectedUser = createAction('[User] Clear Selected User');
