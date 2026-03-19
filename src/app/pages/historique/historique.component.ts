import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import {
  LucideAngularModule, BarChart3, Droplets, Thermometer, Leaf, TrendingUp, TrendingDown,
  Activity, Calendar, Download, Filter, ArrowUpRight, ArrowDownRight, Zap, Waves
} from 'lucide-angular';

interface ParcelStats { id: string; name: string; color: string; stroke: string; }

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [NgClass, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './historique.component.html',
})
export class HistoriqueComponent {
  readonly BarChart3Icon = BarChart3; readonly DropletsIcon = Droplets;
  readonly ThermometerIcon = Thermometer; readonly LeafIcon = Leaf;
  readonly TrendingUpIcon = TrendingUp; readonly TrendingDownIcon = TrendingDown;
  readonly ActivityIcon = Activity; readonly CalendarIcon = Calendar;
  readonly DownloadIcon = Download; readonly FilterIcon = Filter;
  readonly ArrowUpIcon = ArrowUpRight; readonly ArrowDownIcon = ArrowDownRight;
  readonly ZapIcon = Zap; readonly WavesIcon = Waves;

  activeTab: 'water' | 'humidity' | 'temp' | 'ndvi' = 'water';
  activePeriod: '7d' | '30d' | '90d' | '1y' = '30d';

  parcelles: ParcelStats[] = [
    { id: 'p1', name: 'P1 – Tomates', color: 'bg-emerald-500', stroke: '#10b981' },
    { id: 'p2', name: 'P2 – Blé',    color: 'bg-sky-500',     stroke: '#0ea5e9' },
    { id: 'p3', name: 'P3 – Olivier', color: 'bg-slate-500',  stroke: '#64748b' },
    { id: 'p4', name: 'P4 – Vigne',  color: 'bg-amber-500',   stroke: '#f59e0b' },
  ];

  waterMonthly = [320, 280, 450, 380, 520, 290, 180, 340, 410, 350, 300, 260];
  waterLabels = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'];

  humidityHistory = [
    { date: '1/03', p1: 72, p2: 44, p3: 50, p4: 82 },
    { date: '5/03', p1: 70, p2: 42, p3: 48, p4: 80 },
    { date: '9/03', p1: 67, p2: 40, p3: 45, p4: 78 },
    { date: '13/03', p1: 65, p2: 38, p3: 42, p4: 75 },
    { date: '17/03', p1: 62, p2: 36, p3: 40, p4: 77 },
    { date: '21/03', p1: 60, p2: 35, p3: 38, p4: 72 },
    { date: '25/03', p1: 58, p2: 33, p3: 36, p4: 70 },
    { date: '29/03', p1: 65, p2: 38, p3: 45, p4: 80 },
  ];

  tempHistory = [
    { date: '1/03', p1: 25, p2: 28, p3: 24, p4: 22 },
    { date: '5/03', p1: 27, p2: 29, p3: 25, p4: 24 },
    { date: '9/03', p1: 30, p2: 32, p3: 27, p4: 26 },
    { date: '13/03', p1: 33, p2: 35, p3: 30, p4: 28 },
    { date: '17/03', p1: 34, p2: 36, p3: 32, p4: 30 },
    { date: '21/03', p1: 31, p2: 33, p3: 30, p4: 28 },
    { date: '25/03', p1: 28, p2: 30, p3: 27, p4: 25 },
    { date: '29/03', p1: 26, p2: 28, p3: 25, p4: 23 },
  ];

  ndviHistory = [
    { date: '1/03', p1: 0.72, p2: 0.58, p3: 0.68, p4: 0.80 },
    { date: '5/03', p1: 0.74, p2: 0.56, p3: 0.70, p4: 0.82 },
    { date: '9/03', p1: 0.73, p2: 0.54, p3: 0.69, p4: 0.81 },
    { date: '13/03', p1: 0.70, p2: 0.52, p3: 0.67, p4: 0.79 },
    { date: '17/03', p1: 0.68, p2: 0.50, p3: 0.65, p4: 0.77 },
    { date: '21/03', p1: 0.71, p2: 0.53, p3: 0.68, p4: 0.80 },
    { date: '25/03', p1: 0.75, p2: 0.57, p3: 0.72, p4: 0.83 },
    { date: '29/03', p1: 0.76, p2: 0.59, p3: 0.73, p4: 0.84 },
  ];

  kpis = [
    { label: 'Eau totale (30j)', value: '4 200 L', change: -12, unit: 'vs mois préc.' },
    { label: 'Moy. humidité', value: '64%', change: +5, unit: 'toutes parcelles' },
    { label: 'Temp. moy.', value: '28.5°C', change: +3, unit: 'vs semaine préc.' },
    { label: 'NDVI moyen', value: '0.71', change: +2, unit: 'indice végétation' },
    { label: 'Sessions irrig.', value: '28', change: -8, unit: 'ce mois' },
    { label: 'Économies eau', value: '-32%', change: -32, unit: 'vs irrigation manuelle' },
  ];

  recentEvents = [
    { date: '19 Mars 14:30', event: 'Irrigation automatique', parcelle: 'P2 – Blé', value: '180L', type: 'water' },
    { date: '19 Mars 08:00', event: 'Alerte humidité basse', parcelle: 'P2 – Blé', value: '33%', type: 'warning' },
    { date: '18 Mars 16:00', event: 'NDVI mis à jour', parcelle: 'P1 – Tomates', value: '0.76', type: 'ndvi' },
    { date: '18 Mars 09:30', event: 'Irrigation programmée', parcelle: 'P4 – Vigne', value: '220L', type: 'water' },
    { date: '17 Mars 18:00', event: 'Pic température', parcelle: 'P3 – Olivier', value: '36°C', type: 'temp' },
    { date: '16 Mars 12:00', event: 'Pluie détectée', parcelle: 'Toutes', value: '12mm', type: 'rain' },
  ];

  get maxWater(): number { return Math.max(...this.waterMonthly); }

  getBarH(val: number): string { return `${(val / this.maxWater) * 140}px`; }

  getSvgMultiLine(rows: any[], keys: string[], w = 400, h = 120): string[] {
    const allVals = rows.flatMap(r => keys.map(k => r[k]));
    const mn = Math.min(...allVals) * 0.9, mx = Math.max(...allVals) * 1.05;
    return keys.map(k => {
      return rows.map((r, i) => {
        const x = (i / (rows.length - 1)) * w;
        const y = h - ((r[k] - mn) / (mx - mn)) * h;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
    });
  }

  getEventBadge(type: string): string {
    const m: Record<string, string> = {
      water: 'bg-sky-100 text-sky-700', warning: 'bg-amber-100 text-amber-700',
      ndvi: 'bg-emerald-100 text-emerald-700', temp: 'bg-red-100 text-red-700', rain: 'bg-slate-100 text-slate-700'
    };
    return m[type] || 'bg-slate-100 text-slate-600';
  }

  get chartData(): any[] {
    if (this.activeTab === 'humidity') return this.humidityHistory;
    if (this.activeTab === 'temp') return this.tempHistory;
    if (this.activeTab === 'ndvi') return this.ndviHistory;
    return [];
  }
  get chartKeys(): string[] { return ['p1','p2','p3','p4']; }
  get chartLabel(): string {
    if (this.activeTab === 'humidity') return 'Humidité (%)';
    if (this.activeTab === 'temp') return 'Température (°C)';
    if (this.activeTab === 'ndvi') return 'Indice NDVI';
    return 'Eau (L)';
  }
}
