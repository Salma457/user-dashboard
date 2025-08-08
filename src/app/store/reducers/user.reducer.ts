import { createReducer, on } from '@ngrx/store';
import { UserState } from '../models/user.state';
import * as UserActions from '../actions/user.actions';

/**
 * Initial state for user store
 */
export const initialState: UserState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null,
  total: 0,
  currentPage: 1,
  pageSize: 10,
  searchLoading: false,
  searchError: null,
};

/**
 * User reducer for managing user state
 */
export const userReducer = createReducer(
  initialState,

  // Load Users
  on(UserActions.loadUsers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    UserActions.loadUsersSuccess,
    (state, { users, total, page, pageSize }) => ({
      ...state,
      users,
      total,
      currentPage: page,
      pageSize,
      loading: false,
      error: null,
    })
  ),

  on(UserActions.loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Load User Details
  on(UserActions.loadUserDetails, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(UserActions.loadUserDetailsSuccess, (state, { user }) => ({
    ...state,
    selectedUser: user,
    loading: false,
    error: null,
  })),

  on(UserActions.loadUserDetailsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // Search User By ID
  on(UserActions.searchUserById, (state) => ({
    ...state,
    searchLoading: true,
    searchError: null,
  })),

  on(UserActions.searchUserByIdSuccess, (state, { user }) => ({
    ...state,
    selectedUser: user,
    searchLoading: false,
    searchError: null,
  })),

  on(UserActions.searchUserByIdFailure, (state, { error }) => ({
    ...state,
    searchLoading: false,
    searchError: error,
  })),

  // Clear Search
  on(UserActions.clearSearch, (state) => ({
    ...state,
    searchError: null,
  })),

  // UI State
  on(UserActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  on(UserActions.setSelectedUser, (state, { user }) => ({
    ...state,
    selectedUser: user,
  })),

  on(UserActions.clearSelectedUser, (state) => ({
    ...state,
    selectedUser: null,
  }))
);
