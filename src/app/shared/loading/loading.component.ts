import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';

/**
 * Loading component for displaying loading states
 * Shows a progress bar when content is loading
 */
@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule],
  template: `
    <div class="loading-container" *ngIf="isLoading">
      <mat-progress-bar 
        mode="indeterminate" 
        color="primary"
        class="loading-bar">
      </mat-progress-bar>
      <div class="loading-text" *ngIf="message">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    .loading-container {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(2px);
    }

    .loading-bar {
      height: 4px;
    }

    .loading-text {
      text-align: center;
      padding: 8px;
      color: #666;
      font-size: 14px;
    }
  `]
})
export class LoadingComponent {
  @Input() isLoading: boolean = false;
  @Input() message: string = 'Loading...';
}
