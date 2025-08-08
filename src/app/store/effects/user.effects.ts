import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, mergeMap, catchError, switchMap } from 'rxjs/operators';
import { Router } from '@angular/router';

import * as UserActions from '../actions/user.actions';
import { UserService } from '../../services/user.service';

/**
 * Effects for handling user-related side effects
 * Manages API calls and navigation based on actions
 */
@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);
  private store = inject(Store);
  private router = inject(Router);

  /**
   * Effect to load users when loadUsers action is dispatched
   */
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers),
      mergeMap(({ page, pageSize }) =>
        this.userService.getUsers(page, pageSize).pipe(
          map((response) =>
            UserActions.loadUsersSuccess({
              users: response.users,
              total: response.total,
              page,
              pageSize,
            })
          ),
          catchError((error) =>
            of(UserActions.loadUsersFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /**
   * Effect to load user details when loadUserDetails action is dispatched
   */
  loadUserDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUserDetails),
      mergeMap(({ userId }) =>
        this.userService.getUserById(userId).pipe(
          map((user) => UserActions.loadUserDetailsSuccess({ user })),
          catchError((error) =>
            of(UserActions.loadUserDetailsFailure({ error: error.message }))
          )
        )
      )
    )
  );

  /**
   * Effect to search user by ID and navigate to user details
   */
  searchUserById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.searchUserById),
      switchMap(({ userId }) =>
        this.userService.getUserById(userId).pipe(
          map((user) => {
            // Navigate to user details page
            this.router.navigate(['/user', userId]);
            return UserActions.searchUserByIdSuccess({ user });
          }),
          catchError((error) =>
            of(UserActions.searchUserByIdFailure({ error: error.message }))
          )
        )
      )
    )
  );
}
