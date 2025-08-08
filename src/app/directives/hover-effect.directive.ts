import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

/**
 * Custom directive for adding hover effects to elements
 * Provides smooth transitions and visual feedback on hover
 */
@Directive({
  selector: '[appHoverEffect]',
  standalone: true
})
export class HoverEffectDirective {
  @Input() hoverScale: number = 1.05;
  @Input() hoverShadow: string = '0 8px 25px rgba(0, 0, 0, 0.15)';
  @Input() transitionDuration: string = '0.3s';

  private originalTransform: string = '';
  private originalBoxShadow: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {
    // Set initial transition properties
    this.renderer.setStyle(this.el.nativeElement, 'transition', 
      `transform ${this.transitionDuration} ease, box-shadow ${this.transitionDuration} ease`);
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
  }

  /**
   * Handle mouse enter event
   * Applies hover effects: scale and shadow
   */
  @HostListener('mouseenter')
  onMouseEnter(): void {
    // Store original values
    this.originalTransform = this.el.nativeElement.style.transform || '';
    this.originalBoxShadow = this.el.nativeElement.style.boxShadow || '';

    // Apply hover effects
    this.renderer.setStyle(
      this.el.nativeElement, 
      'transform', 
      `scale(${this.hoverScale}) ${this.originalTransform}`
    );
    this.renderer.setStyle(
      this.el.nativeElement, 
      'box-shadow', 
      this.hoverShadow
    );
  }

  /**
   * Handle mouse leave event
   * Removes hover effects and restores original state
   */
  @HostListener('mouseleave')
  onMouseLeave(): void {
    // Restore original values
    this.renderer.setStyle(
      this.el.nativeElement, 
      'transform', 
      this.originalTransform
    );
    this.renderer.setStyle(
      this.el.nativeElement, 
      'box-shadow', 
      this.originalBoxShadow
    );
  }
}
