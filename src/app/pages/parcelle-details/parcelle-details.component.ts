import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { FillBarComponent } from '../../components/dashboard/fill-bar.component';

interface ParcelleInfo {
  name: string; surface: string; type: string; humidity: number; temp: number;
}
interface ChartPoint { date: string; value: number; }

@Component({
  selector: 'app-parcelle-details',
  standalone: true,
  imports: [RouterLink, NgClass, DashboardLayoutComponent, FillBarComponent],
  templateUrl: './parcelle-details.component.html',
})
export class ParcelleDetailsComponent implements OnInit {
  id = '';
  parcelle: ParcelleInfo | null = null;

  private data: Record<string, ParcelleInfo> = {
    '1': { name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage', humidity: 65, temp: 32 },
    '2': { name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers', humidity: 38, temp: 35 },
    '3': { name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur', humidity: 42, temp: 37 },
    '4': { name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes', humidity: 78, temp: 30 },
  };

  humidityHistory: ChartPoint[] = [
    { date: '05/03', value: 70 }, { date: '06/03', value: 65 }, { date: '07/03', value: 58 },
    { date: '08/03', value: 50 }, { date: '09/03', value: 45 }, { date: '10/03', value: 42 },
  ];
  tempHistory: ChartPoint[] = [
    { date: '05/03', value: 28 }, { date: '06/03', value: 30 }, { date: '07/03', value: 32 },
    { date: '08/03', value: 35 }, { date: '09/03', value: 34 }, { date: '10/03', value: 37 },
  ];
  irrigationHistory = [
    { date: '10/03/2026', duree: '15 min', eau: '120 L' },
    { date: '09/03/2026', duree: '20 min', eau: '160 L' },
    { date: '08/03/2026', duree: '10 min', eau: '80 L' },
    { date: '07/03/2026', duree: '15 min', eau: '120 L' },
    { date: '05/03/2026', duree: '25 min', eau: '200 L' },
  ];

  getBarW(val: number, data: ChartPoint[]): string {
    const max = Math.max(...data.map(d => d.value));
    return `${(val / max) * 100}%`;
  }

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '1';
    this.parcelle = this.data[this.id] || null;
  }
}
