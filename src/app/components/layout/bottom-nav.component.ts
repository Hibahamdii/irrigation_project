import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule, Home, Map, Droplets, BarChart3, Bell, Settings, LogIn, CloudSun
} from 'lucide-angular';
import { NgClass } from '@angular/common';

interface NavItem {
  path: string;
  label: string;
  exact: boolean;
  icon: typeof Home;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule, NgClass],
  templateUrl: './bottom-nav.component.html',
})
export class BottomNavComponent {
  navItems: NavItem[] = [
    { path: '/', icon: Home, label: 'Accueil', exact: true },
    { path: '/parcelles', icon: Map, label: 'Parcelles', exact: false },
    { path: '/irrigation', icon: Droplets, label: 'Irrigation', exact: false },
    { path: '/meteo', icon: CloudSun, label: 'Météo', exact: false },
    { path: '/historique', icon: BarChart3, label: 'Stats', exact: false },
    { path: '/alertes', icon: Bell, label: 'Alertes', exact: false },
    { path: '/settings', icon: Settings, label: 'Config', exact: false },
    { path: '/login', icon: LogIn, label: 'Login', exact: false },
  ];
}
