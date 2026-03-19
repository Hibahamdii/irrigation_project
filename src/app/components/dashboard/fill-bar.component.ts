import { Component, Input } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-fill-bar',
  standalone: true,
  imports: [NgClass, NgStyle],
  templateUrl: './fill-bar.component.html',
})
export class FillBarComponent {
  @Input() value = 0;
  @Input() max = 100;
  @Input() label = '';
  @Input() height = 'h-32';
  @Input() variant: 'primary' | 'accent' | 'warning' = 'primary';

  get percentage(): number {
    return Math.min((this.value / this.max) * 100, 100);
  }
}
