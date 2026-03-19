import { Component, OnDestroy } from '@angular/core';
import { NgClass } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';

interface IrrigationState {
  id: number;
  name: string;
  status: 'off' | 'running';
  timer: number;
}

interface Schedule {
  parcelle: string;
  time: string;
  duration: string;
  active: boolean;
}

@Component({
  selector: 'app-irrigation',
  standalone: true,
  imports: [NgClass, DashboardLayoutComponent],
  templateUrl: './irrigation.component.html',
})
export class IrrigationComponent implements OnDestroy {
  irrigationState: IrrigationState[] = [
    { id: 1, name: 'Parcelle Nord', status: 'off', timer: 0 },
    { id: 2, name: 'Oliveraie Est', status: 'off', timer: 0 },
    { id: 3, name: 'Champ de Blé', status: 'off', timer: 0 },
    { id: 4, name: 'Jardin Légumes', status: 'off', timer: 0 },
  ];

  schedules: Schedule[] = [
    { parcelle: 'Parcelle Nord', time: '06:00', duration: '10 min', active: true },
    { parcelle: 'Oliveraie Est', time: '07:00', duration: '15 min', active: true },
    { parcelle: 'Champ de Blé', time: '06:30', duration: '20 min', active: false },
    { parcelle: 'Jardin Légumes', time: '05:30', duration: '12 min', active: true },
  ];

  private intervals: Record<number, ReturnType<typeof setInterval>> = {};

  startIrrigation(id: number): void {
    this.irrigationState = this.irrigationState.map(p =>
      p.id === id ? { ...p, status: 'running' as const, timer: 900 } : p
    );
    this.intervals[id] = setInterval(() => {
      this.irrigationState = this.irrigationState.map(p => {
        if (p.id === id && p.timer > 0) {
          const newTimer = p.timer - 1;
          if (newTimer <= 0) {
            clearInterval(this.intervals[id]);
            return { ...p, status: 'off' as const, timer: 0 };
          }
          return { ...p, timer: newTimer };
        }
        return p;
      });
    }, 1000);
  }

  stopIrrigation(id: number): void {
    clearInterval(this.intervals[id]);
    this.irrigationState = this.irrigationState.map(p =>
      p.id === id ? { ...p, status: 'off' as const, timer: 0 } : p
    );
  }

  formatTimer(seconds: number): string {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  ngOnDestroy(): void {
    Object.values(this.intervals).forEach(clearInterval);
  }
}
