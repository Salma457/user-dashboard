import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { trigger, transition, style, animate } from '@angular/animations';

import { User } from '../../models/user.model';
import * as UserActions from '../../store/actions/user.actions';
import * as UserSelectors from '../../store/selectors/user.selectors';

/**
 * User details component for displaying comprehensive user information
 * Shows user avatar, personal details, contact info, and address
 */
@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDividerModule,
  ],
  template: `
    <div class="user-details-container" [@fadeInAnimation]>
      <!-- Back Button -->
      <div class="back-button-container">
        <button
          mat-button
          color="primary"
          (click)="goBack()"
          class="back-button"
        >
          <mat-icon>arrow_back</mat-icon>
          Back to Users
        </button>
      </div>

      <!-- Loading State -->
      <div class="loading-container" *ngIf="loading$ | async">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading user details...</p>
      </div>

      <!-- Error State -->
      <div class="error-container" *ngIf="error$ | async as error">
        <mat-card class="error-card">
          <mat-card-content>
            <mat-icon color="warn" class="error-icon">error</mat-icon>
            <h3>Error Loading User Details</h3>
            <p>{{ error }}</p>
            <button mat-raised-button color="primary" (click)="retryLoadUser()">
              <mat-icon>refresh</mat-icon>
              Retry
            </button>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- User Details -->
      <div
        class="user-details-content"
        *ngIf="user$ | async as user; else noUser"
      >
        <mat-card class="user-profile-card">
          <div class="profile-header">
            <img
              [src]="user.image"
              [alt]="user.firstName + ' ' + user.lastName"
              class="user-avatar-large"
              (error)="onImageError($event)"
            />

            <div class="profile-info">
              <h1 class="user-name-large">
                {{ user.firstName }} {{ user.lastName }}
              </h1>
              <p class="user-username-large">{{ '@' + user.username }}</p>
              <div class="user-chips">
                <mat-chip color="primary">ID: {{ user.id }}</mat-chip>
                <mat-chip color="accent">{{ user.age }} years old</mat-chip>
                <mat-chip color="warn">{{ user.gender }}</mat-chip>
              </div>
            </div>
          </div>

          <mat-divider></mat-divider>

          <mat-card-content class="profile-content">
            <div class="details-grid">
              <!-- Personal Information -->
              <div class="detail-section">
                <h3 class="section-title">
                  <mat-icon>person</mat-icon>
                  Personal Information
                </h3>
                <div class="detail-item">
                  <span class="label">Full Name:</span>
                  <span class="value"
                    >{{ user.firstName }} {{ user.lastName }}</span
                  >
                </div>
                <div class="detail-item">
                  <span class="label">Username:</span>
                  <span class="value">{{ user.username }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Age:</span>
                  <span class="value">{{ user.age }} years</span>
                </div>
                <div class="detail-item">
                  <span class="label">Gender:</span>
                  <span class="value">{{ user.gender }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Birth Date:</span>
                  <span class="value">{{
                    user.birthDate | date : 'longDate'
                  }}</span>
                </div>
              </div>

              <!-- Contact Information -->
              <div class="detail-section">
                <h3 class="section-title">
                  <mat-icon>contact_mail</mat-icon>
                  Contact Information
                </h3>
                <div class="detail-item">
                  <span class="label">Email:</span>
                  <span class="value">{{ user.email }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Phone:</span>
                  <span class="value">{{ user.phone }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Domain:</span>
                  <span class="value">{{ user.domain }}</span>
                </div>
              </div>

              <!-- Address Information -->
              <div class="detail-section">
                <h3 class="section-title">
                  <mat-icon>location_on</mat-icon>
                  Address
                </h3>
                <div class="detail-item">
                  <span class="label">Street:</span>
                  <span class="value">{{ user.address.address }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">City:</span>
                  <span class="value">{{ user.address.city }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">State:</span>
                  <span class="value">{{ user.address.state }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Postal Code:</span>
                  <span class="value">{{ user.address.postalCode }}</span>
                </div>
              </div>

              <!-- Company Information -->
              <div class="detail-section">
                <h3 class="section-title">
                  <mat-icon>business</mat-icon>
                  Company
                </h3>
                <div class="detail-item">
                  <span class="label">Company:</span>
                  <span class="value">{{ user.company.name }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Title:</span>
                  <span class="value">{{ user.company.title }}</span>
                </div>
                <div class="detail-item">
                  <span class="label">Department:</span>
                  <span class="value">{{ user.company.department }}</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <ng-template #noUser>
        <div
          class="no-user-container"
          *ngIf="!(loading$ | async) && !(error$ | async)"
        >
          <mat-card class="no-user-card">
            <mat-card-content>
              <mat-icon class="no-user-icon">person_off</mat-icon>
              <h3>User Not Found</h3>
              <p>The requested user could not be found.</p>
              <button mat-raised-button color="primary" (click)="goBack()">
                <mat-icon>arrow_back</mat-icon>
                Back to Users
              </button>
            </mat-card-content>
          </mat-card>
        </div>
      </ng-template>
    </div>
  `,
  styles: [
    `
      .user-details-container {
        max-width: 1000px;
        margin: 0 auto;
        padding: 24px;
        min-height: calc(100vh - 200px);
      }

      .back-button-container {
        margin-bottom: 24px;
      }

      .back-button {
        font-size: 16px;
        padding: 8px 16px;
      }

      .loading-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 60px 20px;
        gap: 16px;
      }

      .loading-container p {
          color: var(--text-secondary);

        font-size: 16px;
      }

      .error-container,
      .no-user-container {
        display: flex;
        justify-content: center;
        padding: 40px 20px;
      }

      .error-card,
      .no-user-card {
        max-width: 400px;
        text-align: center;
        padding: 32px;
      }

      .error-icon,
      .no-user-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        margin-bottom: 16px;
        opacity: 0.6;
      }

      .error-card h3,
      .no-user-card h3 {
        margin: 16px 0 8px 0;
        color: #333;
      }

      .error-card p,
      .no-user-card p {
          color: var(--text-secondary);

        margin-bottom: 24px;
      }

      .user-profile-card {
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      }

      .profile-header {
        display: flex;
        align-items: center;
        padding: 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }

      .user-avatar-large {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        border: 4px solid rgba(255, 255, 255, 0.3);
        object-fit: cover;
        margin-right: 24px;
      }

      .profile-info {
        flex: 1;
      }

      .user-name-large {
        margin: 0 0 8px 0;
        font-size: 2.5rem;
        font-weight: 700;
      }

      .user-username-large {
        margin: 0 0 16px 0;
        font-size: 1.2rem;
        opacity: 0.9;
      }

      .user-chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .profile-content {
        padding: 32px;
      }

      .details-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 32px;
      }

      .detail-section {
        background: var(--card-bg);
        padding: 24px;
        border-radius: 12px;
       border: 1px solid var(--border-color);
      }

      .section-title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 20px 0;
        color: var(--text-primary);
        font-size: 1.3rem;
        font-weight: 600;
      }

      .section-title mat-icon {
        color: var(--text-primary);
      }

      .detail-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #e9ecef;
      }

      .detail-item:last-child {
        border-bottom: none;
      }

      .label {
        font-weight: 600;
          color: var(--text-secondary);
        min-width: 120px;
      }

      .value {
       color: var(--text-primary);
        text-align: right;
        flex: 1;
        margin-left: 16px;
      }

      @media (max-width: 768px) {
        .user-details-container {
          padding: 16px;
        }

        .profile-header {
          flex-direction: column;
          text-align: center;
          padding: 24px;
        }

        .user-avatar-large {
          margin-right: 0;
          margin-bottom: 16px;
        }

        .user-name-large {
          font-size: 2rem;
        }

        .details-grid {
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .detail-item {
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .value {
          text-align: left;
          margin-left: 0;
        }
      }
    `,
  ],
  animations: [
    trigger('fadeInAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate(
          '300ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
    ]),
  ],
})
export class UserDetailsComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  user$: Observable<User | null> = this.store.select(
    UserSelectors.selectSelectedUser
  );
  loading$: Observable<boolean> = this.store.select(
    UserSelectors.selectLoading
  );
  error$: Observable<string | null> = this.store.select(
    UserSelectors.selectError
  );

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Get user ID from route params and load user details
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const userId = parseInt(params['id'], 10);
      if (userId && !isNaN(userId)) {
        // Use setTimeout to avoid ExpressionChangedAfterItHasBeenCheckedError
        setTimeout(() => {
          this.store.dispatch(UserActions.loadUserDetails({ userId }));
        }, 0);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Navigate back to user list
   */
  goBack(): void {
    this.router.navigate(['/']);
  }

  /**
   * Retry loading user details
   */
  retryLoadUser(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const userId = parseInt(params['id'], 10);
      if (userId && !isNaN(userId)) {
        setTimeout(() => {
          this.store.dispatch(UserActions.loadUserDetails({ userId }));
        }, 0);
      }
    });
  }

  /**
   * Handle image loading errors
   */
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/120x120/cccccc/666666?text=User';
  }
}
