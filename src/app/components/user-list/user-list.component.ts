import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  inject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  trigger,
  transition,
  style,
  animate,
  stagger,
  query,
} from '@angular/animations';

import { User } from '../../models/user.model';
import { UserCardComponent } from '../user-card/user-card.component';
import * as UserActions from '../../store/actions/user.actions';
import * as UserSelectors from '../../store/selectors/user.selectors';

/**
 * User list component with pagination and animations
 * Displays paginated list of users with smooth animations
 */
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    UserCardComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="user-list-container">
      <!-- Loading State -->
      <div class="loading-container" *ngIf="loading$ | async">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading users...</p>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="error$ | async as error">
        <mat-card class="error-card">
          <mat-card-content>
            <mat-icon color="warn" class="error-icon">error</mat-icon>
            <h3>Error Loading Users</h3>
            <p>{{ error }}</p>
            <button
              mat-raised-button
              color="primary"
              (click)="retryLoadUsers()"
            >
              <mat-icon>refresh</mat-icon>
              Retry
            </button>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Users Grid -->
      <div
        class="users-grid"
        *ngIf="(users$ | async)?.length && !(loading$ | async)"
        [@listAnimation]="(users$ | async)?.length"
      >
        <app-user-card
          *ngFor="let user of users$ | async; trackBy: trackByUserId"
          [user]="user"
          [@itemAnimation]
        >
        </app-user-card>
      </div>

      <!-- Empty State -->
      <div
        class="empty-container"
        *ngIf="
          !(users$ | async)?.length && !(loading$ | async) && !(error$ | async)
        "
      >
        <mat-card class="empty-card">
          <mat-card-content>
            <mat-icon class="empty-icon">people_outline</mat-icon>
            <h3>No Users Found</h3>
            <p>No users are available at the moment.</p>
            <button
              mat-raised-button
              color="primary"
              (click)="retryLoadUsers()"
            >
              <mat-icon>refresh</mat-icon>
              Load Users
            </button>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Pagination -->
      <mat-paginator
        *ngIf="(users$ | async)?.length && !(loading$ | async)"
        [length]="total$ | async"
        [pageSize]="pageSize$ | async"
        [pageIndex]="((currentPage$ | async) || 1) - 1"
        [pageSizeOptions]="[5, 10, 20, 50]"
        (page)="onPageChange($event)"
        aria-label="Select page"
      >
      </mat-paginator>
    </div>
  `,
  styles: [
    `
      .user-list-container {
        max-width: 1200px;
        margin: 40px auto 0;
        padding: 24px;
        min-height: calc(100vh - 200px);
      }

      .loading-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 60px 20px;
        gap: 16px;
        color: var(--text-secondary);
      }

      .loading-container p {
        color: #666;
        font-size: 16px;
      }

      .error-container,
      .empty-container {
        display: flex;
        justify-content: center;
        padding: 40px 20px;
      }

      .error-card,
      .empty-card {
        max-width: 400px;
        text-align: center;
        padding: 32px;
      }

      .error-icon,
      .empty-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        margin-bottom: 16px;
        opacity: 0.6;
      }

      .error-card h3,
      .empty-card h3 {
        margin: 16px 0 8px 0;
        color: var(--text-primary);
      }

      .error-card p,
      .empty-card p {
        color: var(--text-secondary);
        margin-bottom: 24px;
      }

      .users-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 24px;
        margin-bottom: 32px;
      }

      mat-paginator {
        background: transparent;
        border-top: 1px solid var(--border-color);
        margin-top: 24px;
      }

      @media (max-width: 768px) {
        .user-list-container {
          padding: 16px;
          margin-top: 150px;
        }

        .users-grid {
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .error-card,
        .empty-card {
          margin: 0 16px;
        }
      }
    `,
  ],
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(
          ':enter',
          [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            stagger(100, [
              animate(
                '300ms ease-out',
                style({ opacity: 1, transform: 'translateY(0)' })
              ),
            ]),
          ],
          { optional: true }
        ),
      ]),
    ]),
    trigger('itemAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
})
export class UserListComponent implements OnInit, OnDestroy, AfterViewInit {
  private store = inject(Store);

  users$: Observable<User[]> = this.store.select(UserSelectors.selectUsers);
  loading$: Observable<boolean> = this.store.select(
    UserSelectors.selectLoading
  );
  error$: Observable<string | null> = this.store.select(
    UserSelectors.selectError
  );
  total$: Observable<number> = this.store.select(UserSelectors.selectTotal);
  currentPage$: Observable<number> = this.store.select(
    UserSelectors.selectCurrentPage
  );
  pageSize$: Observable<number> = this.store.select(
    UserSelectors.selectPageSize
  );

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Load initial users
    this.store.dispatch(UserActions.loadUsers({ page: 1, pageSize: 10 }));
  }

  ngAfterViewInit(): void {
    // View initialization complete
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load users for current page
   */
  private loadUsers(): void {
    this.currentPage$.pipe(takeUntil(this.destroy$)).subscribe((page) => {
      this.pageSize$.pipe(takeUntil(this.destroy$)).subscribe((pageSize) => {
        this.store.dispatch(UserActions.loadUsers({ page, pageSize }));
      });
    });
  }

  /**
   * Handle pagination changes
   */
  onPageChange(event: PageEvent): void {
    const newPage = event.pageIndex + 1;
    const newPageSize = event.pageSize;

    this.store.dispatch(
      UserActions.loadUsers({
        page: newPage,
        pageSize: newPageSize,
      })
    );
  }

  /**
   * Retry loading users
   */
  retryLoadUsers(): void {
    setTimeout(() => {
      this.loadUsers();
    }, 0);
  }

  /**
   * Track function for ngFor optimization
   */
  trackByUserId(index: number, user: User): number {
    return user.id;
  }
}
