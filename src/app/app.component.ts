import {
  Component,
  inject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

import { HeaderComponent } from './components/header/header.component';
import { LoadingComponent } from './shared/loading/loading.component';
import * as UserSelectors from './store/selectors/user.selectors';
import { ThemeService } from './services/theme.service';

/**
 * Main application component
 * Contains the header, loading indicator, and router outlet
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, LoadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header></app-header>
    <app-loading [isLoading]="isLoading"></app-loading>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `
      .main-content {
        min-height: calc(100vh - 64px);
        background: var(--primary-bg);
        transition: all 0.3s ease;
      }
    `,
  ],
})
export class AppComponent {
  private store = inject(Store);
  private cdr = inject(ChangeDetectorRef);
  private themeService = inject(ThemeService);
  private destroy$ = new Subject<void>();

  isLoading = false;

  constructor() {
    // Initialize theme service
    this.themeService.getCurrentTheme();

    this.store
      .select(UserSelectors.selectIsLoading)
      .pipe(distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((loading) => {
        this.isLoading = loading;
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
