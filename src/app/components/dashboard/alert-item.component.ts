import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-alert-item',
  standalone: true,
  imports: [NgClass],
  templateUrl: './alert-item.component.html',
})
export class AlertItemComponent {
  @Input() type: 'warning' | 'info' | 'critical' = 'info';
  @Input() message = '';
  @Input() parcelle = '';
  @Input() time = '';
}
