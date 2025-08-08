import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

import { User } from '../../models/user.model';

/**
 * User card component for displaying individual user information
 * Shows user avatar, name, and basic details with hover effects
 */
@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  ],
  template: `
    <mat-card class="user-card" (click)="navigateToUserDetails()">
      <div class="card-header">
        <img
          [src]="user.image"
          [alt]="user.firstName + ' ' + user.lastName"
          class="user-avatar"
          (error)="onImageError($event)"
        />

        <div class="user-info">
          <h3 class="user-name">{{ user.firstName }} {{ user.lastName }}</h3>
          <p class="user-username">{{ '@' + user.username }}</p>
          <mat-chip-set>
            <mat-chip color="primary" variant="outlined">
              ID: {{ user.id }}
            </mat-chip>
            <mat-chip color="accent" variant="outlined">
              {{ user.age }} years
            </mat-chip>
          </mat-chip-set>
        </div>
      </div>

      <mat-card-content class="card-content">
        <div class="user-details">
          <div class="detail-item">
            <mat-icon>email</mat-icon>
            <span>{{ user.email }}</span>
          </div>
          <div class="detail-item">
            <mat-icon>phone</mat-icon>
            <span>{{ user.phone }}</span>
          </div>
          <div class="detail-item">
            <mat-icon>location_on</mat-icon>
            <span>{{ user.address.city }}, {{ user.address.state }}</span>
          </div>
        </div>
      </mat-card-content>

      <mat-card-actions class="card-actions">
        <button
          mat-button
          color="primary"
          (click)="navigateToUserDetails(); $event.stopPropagation()"
        >
          <mat-icon>visibility</mat-icon>
          View Details
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [
    `
      .user-card {
        margin: 16px;
        border-radius: 12px;
        overflow: hidden;
  background: var(--card-bg);
        border: 1px solid #e9ecef;
      }

      .card-header {
        display: flex;
        align-items: center;
        padding: 20px;
  background: var(--primary-bg);
  color: var(--text-primary);
      }

      .user-avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.3);
        object-fit: cover;
        margin-right: 16px;
      }

      .user-info {
        flex: 1;
      }

      .user-name {
        margin: 0 0 4px 0;
        font-size: 1.4rem;
        font-weight: 600;
      }

      .user-username {
        margin: 0 0 12px 0;
        opacity: 0.9;
        font-size: 0.9rem;
      }

      .card-content {
        padding: 20px;
      }

      .user-details {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .detail-item {
        display: flex;
        align-items: center;
        gap: 8px;
  color: var(--text-secondary);
      }

      .detail-item mat-icon {
        font-size: 18px;
        width: 18px;
        height: 18px;
  color: var(--text-secondary);
      }

      .card-actions {
        padding: 16px 20px;
        display: flex;
        justify-content: flex-end;
        border-top: 1px solid #e9ecef;
      }

      @media (max-width: 768px) {
        .user-card {
          margin: 8px;
        }

        .card-header {
          flex-direction: column;
          text-align: center;
          padding: 16px;
        }

        .user-avatar {
          margin-right: 0;
          margin-bottom: 12px;
        }

        .user-name {
          font-size: 1.2rem;
        }
      }
    `,
  ],
})
export class UserCardComponent {
  @Input() user!: User;

  constructor(private router: Router) {}

  /**
   * Navigate to user details page
   */
  navigateToUserDetails(): void {
    this.router.navigate(['/user', this.user.id]);
  }

  /**
   * Handle image loading errors
   * Sets a fallback avatar image
   */
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/80x80/cccccc/666666?text=User';
  }
}
