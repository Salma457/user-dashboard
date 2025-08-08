import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Store } from '@ngrx/store';
import {
  Observable,
  Subject,
  debounceTime,
  distinctUntilChanged,
  takeUntil,
} from 'rxjs';

import * as UserActions from '../../store/actions/user.actions';
import * as UserSelectors from '../../store/selectors/user.selectors';
import { ThemeService } from '../../services/theme.service';
import type { Theme } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  template: `
    <mat-toolbar color="primary" class="header" [class.dark-theme]="(theme$ | async) === 'dark'">
      <div class="header-container">
        <div class="brand-section">
          <div class="logo" (click)="navigateHome()">
            <div class="logo-icon-container">
              <mat-icon class="logo-icon">people_alt</mat-icon>
            </div>
            <span class="app-name">User Management</span>
          </div>
        </div>

        <div class="search-section">
          <mat-form-field appearance="fill" class="search-field">
            <input
              matInput
              type="number"
              placeholder="Enter user ID..."
              [(ngModel)]="searchValue"
              (input)="onSearchInput($event)"
              [disabled]="(searchLoading$ | async) || false"
              min="1"
            />
            <mat-icon matPrefix class="search-icon">search</mat-icon>
            <button
              matSuffix
              mat-icon-button
              aria-label="Clear search"
              *ngIf="searchValue"
              (click)="clearSearch()"
            >
              <mat-icon>close</mat-icon>
            </button>
          </mat-form-field>

          <div class="search-error" *ngIf="searchError$ | async as error">
            <mat-icon class="error-icon">error_outline</mat-icon>
            <span class="error-text">{{ error }}</span>
          </div>
        </div>

        <div class="actions-section">
          <button
            mat-icon-button
            [matTooltip]="(theme$ | async) === 'dark' ? 'Light mode' : 'Dark mode'"
            (click)="toggleTheme()"
            class="theme-toggle"
          >
            <mat-icon>{{ (theme$ | async) === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
        </div>
      </div>
    </mat-toolbar>
  `,
  styles: [
    `
      /* Main header styles */
      .header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
        height: 70px;
        padding: 0 24px;
        background: linear-gradient(135deg, #6a1b9a 0%, #9c27b0 100%);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        animation: slideDown 0.5s ease-out;
      }

      .header.dark-theme {
        background: linear-gradient(135deg, #4a148c 0%, #7b1fa2 100%);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      .header-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        max-width: 1440px;
        margin: 0 auto;
        height: 100%;
      }

      /* Add padding to main content to account for fixed header */
      :host {
        display: block;
        margin-top: 70px;
      }

      /* Brand section styles */
      .brand-section {
        display: flex;
        align-items: center;
        flex: 0 0 auto;
      }

      .logo {
        display: flex;
        align-items: center;
        gap: 16px;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .logo:hover {
        transform: translateX(4px);
      }

      .logo:hover .logo-icon-container {
        transform: rotate(-10deg) scale(1.1);
      }

      .logo-icon-container {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.15);
        border-radius: 50%;
        padding: 8px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .logo-icon {
        font-size: 24px;
        width: 24px;
        height: 24px;
        color: rgba(255, 255, 255, 0.9);
      }

      .app-name {
        font-size: 1.3rem;
        font-weight: 600;
        color: white;
        letter-spacing: 0.5px;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      }

      /* Search section styles - Modified to remove outlines */
      .search-section {
        flex: 1;
        max-width: 500px;
        margin: 0 32px;
        position: relative;
      }

      .search-field {
        width: 100%;
      }

      .search-field ::ng-deep .mat-mdc-text-field-wrapper {
        background-color: rgba(255, 255, 255, 0.15) !important;
        backdrop-filter: blur(8px);
        border-radius: 28px !important;
        transition: all 0.3s ease;
        border: none !important;
      }

      /* Remove all outline elements */
      .search-field ::ng-deep .mdc-notched-outline {
        display: none !important;
      }

      .search-field ::ng-deep .mat-mdc-form-field-focus-overlay {
        background-color: transparent !important;
      }

      .search-field ::ng-deep .mat-mdc-form-field-infix {
        padding-top: 12px !important;
        padding-bottom: 12px !important;
      }

      .search-field ::ng-deep .mat-mdc-input-element {
        color: white !important;
        font-size: 14px;
        caret-color: white;
        padding-left: 8px !important;
      }

      .search-field ::ng-deep .mat-mdc-input-element::placeholder {
        color: rgba(255, 255, 255, 0.7) !important;
        opacity: 1 !important;
      }

      .search-field ::ng-deep .mat-mdc-form-field-label {
        display: none !important;
      }

      .search-field ::ng-deep .mat-mdc-form-field-subscript-wrapper {
        display: none;
      }

      .search-field ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
        background-color: rgba(255, 255, 255, 0.25) !important;
      }

      .search-icon {
        color: rgba(255, 255, 255, 0.7) !important;
        margin-right: 4px;
      }

      .search-error {
        position: absolute;
        bottom: -24px;
        left: 0;
        display: flex;
        align-items: center;
        gap: 6px;
        color: #ffcdd2;
        font-size: 12px;
        padding: 4px 8px;
        border-radius: 4px;
        background-color: rgba(211, 47, 47, 0.2);
        animation: fadeIn 0.3s ease-out;
      }

      .error-icon {
        font-size: 16px;
        width: 16px;
        height: 16px;
      }

      /* Actions section styles */
      .actions-section {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 0 0 auto;
      }

      .theme-toggle {
        color: white;
        transition: all 0.3s ease;
      }

      .theme-toggle:hover {
        transform: scale(1.15) rotate(15deg);
        color: #ffeb3b;
      }

      /* Animations */
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(-5px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes slideDown {
        from {
          transform: translateY(-100%);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      /* Responsive styles */
      @media (max-width: 992px) {
        .header {
          padding: 0 16px;
          height: 64px;
        }

        :host {
          margin-top: 64px;
        }

        .app-name {
          font-size: 1.2rem;
        }

        .search-section {
          margin: 0 16px;
        }
      }

      @media (max-width: 768px) {
        .header {
          height: auto;
          padding: 12px 16px;
        }

        :host {
          margin-top: 100px;
        }

        .header-container {
          flex-wrap: wrap;
          gap: 12px;
        }

        .brand-section {
          order: 1;
          flex: 1;
        }

        .search-section {
          order: 3;
          flex: 1 0 100%;
          margin: 8px 0 0 0;
          max-width: 100%;
        }

        .actions-section {
          order: 2;
        }

        .search-error {
          bottom: -20px;
        }
      }

      @media (max-width: 480px) {
        .header {
          padding: 8px 12px;
        }

        :host {
          margin-top: 90px;
        }

        .app-name {
          font-size: 1.1rem;
        }

        .logo-icon-container {
          width: 36px;
          height: 36px;
        }

        .logo-icon {
          font-size: 20px;
          width: 20px;
          height: 20px;
        }
      }
    `,
  ],
})
export class HeaderComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private themeService = inject(ThemeService);

  searchValue: string = '';
  searchLoading$: Observable<boolean> = this.store.select(
    UserSelectors.selectSearchLoading
  );
  searchError$: Observable<string | null> = this.store.select(
    UserSelectors.selectSearchError
  );
  theme$: Observable<Theme> = this.themeService.theme$;
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.store.dispatch(UserActions.clearSearch());

    this.searchError$
      .pipe(takeUntil(this.destroy$))
      .subscribe((error) => {
        if (error) {
          console.error('Search error:', error);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  navigateHome(): void {
    console.log('Navigate to home');
  }

  clearSearch(): void {
    this.searchValue = '';
    this.store.dispatch(UserActions.clearSearch());
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    if (value === '') {
      this.store.dispatch(UserActions.clearSearch());
      return;
    }

    if (value && !isNaN(Number(value))) {
      const userId = parseInt(value, 10);
      if (userId > 0) {
        this.store.dispatch(UserActions.searchUserById({ userId }));
      } else {
        this.store.dispatch(
          UserActions.searchUserByIdFailure({
            error: 'Please enter a valid user ID (must be greater than 0)',
          })
        );
      }
    } else {
      this.store.dispatch(
        UserActions.searchUserByIdFailure({
          error: 'Please enter a valid numeric user ID',
        })
      );
    }
  }
}
