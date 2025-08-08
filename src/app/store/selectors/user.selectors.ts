import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from '../models/user.state';

/**
 * Feature selector for user state
 */
export const selectUserState = createFeatureSelector<UserState>('user');

/**
 * Selectors for user data
 */
export const selectUsers = createSelector(
  selectUserState,
  (state: UserState) => state.users
);

export const selectSelectedUser = createSelector(
  selectUserState,
  (state: UserState) => state.selectedUser
);

export const selectLoading = createSelector(
  selectUserState,
  (state: UserState) => state.loading
);

export const selectError = createSelector(
  selectUserState,
  (state: UserState) => state.error
);

export const selectTotal = createSelector(
  selectUserState,
  (state: UserState) => state.total
);

export const selectCurrentPage = createSelector(
  selectUserState,
  (state: UserState) => state.currentPage
);

export const selectPageSize = createSelector(
  selectUserState,
  (state: UserState) => state.pageSize
);

export const selectSearchLoading = createSelector(
  selectUserState,
  (state: UserState) => state.searchLoading
);

export const selectSearchError = createSelector(
  selectUserState,
  (state: UserState) => state.searchError
);

/**
 * Computed selectors
 */
export const selectTotalPages = createSelector(
  selectTotal,
  selectPageSize,
  (total, pageSize) => Math.ceil(total / pageSize)
);

export const selectHasUsers = createSelector(
  selectUsers,
  (users) => users.length > 0
);

export const selectIsLoading = createSelector(
  selectLoading,
  selectSearchLoading,
  (loading, searchLoading) => loading || searchLoading
);
