import { Component } from '@angular/core';
import { BottomNavComponent } from './bottom-nav.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [BottomNavComponent],
  templateUrl: './dashboard-layout.component.html',
})
export class DashboardLayoutComponent {}
