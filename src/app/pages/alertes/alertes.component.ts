import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { AlertAIChatDialogComponent } from '../../components/alertes/alert-ai-chat-dialog.component';
import { LucideAngularModule, Bot } from 'lucide-angular';

interface AlertData {
  date: string;
  parcelle: string;
  type: 'warning' | 'critical' | 'info';
  message: string;
}

@Component({
  selector: 'app-alertes',
  standalone: true,
  imports: [NgClass, DashboardLayoutComponent, AlertAIChatDialogComponent, LucideAngularModule],
  templateUrl: './alertes.component.html',
})
export class AlertesComponent {
  readonly BotIcon = Bot;

  chatAlert: AlertData | null = null;

  alertsData: AlertData[] = [
    { date: '10/03/2026 14:23', parcelle: 'Parcelle 2', type: 'warning', message: 'Humidité faible — 38%' },
    { date: '10/03/2026 13:45', parcelle: 'Parcelle 3', type: 'critical', message: 'Température élevée — 37°C' },
    { date: '10/03/2026 14:00', parcelle: 'Parcelle 1', type: 'info', message: 'Irrigation recommandée' },
    { date: '09/03/2026 18:30', parcelle: 'Parcelle 4', type: 'info', message: 'Irrigation terminée avec succès' },
    { date: '09/03/2026 12:15', parcelle: 'Parcelle 2', type: 'warning', message: 'Humidité faible — 40%' },
    { date: '08/03/2026 15:00', parcelle: 'Parcelle 3', type: 'critical', message: 'Température élevée — 38°C' },
    { date: '08/03/2026 07:00', parcelle: 'Parcelle 1', type: 'info', message: 'Irrigation automatique démarrée' },
    { date: '07/03/2026 16:45', parcelle: 'Parcelle 2', type: 'warning', message: 'Capteur humidité — signal faible' },
  ];

  getTypeLabel(type: string): string {
    if (type === 'warning') return 'Avertissement';
    if (type === 'critical') return 'Critique';
    return 'Info';
  }
}
