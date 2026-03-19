import { Component, AfterViewInit, OnDestroy, OnInit, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import {
  LucideAngularModule, Search, Droplets, Wind, Gauge, Sun, Cloud, CloudRain, CloudSun,
  Eye, Sprout, Bell, ArrowRight, Zap, TrendingUp, TrendingDown, Thermometer,
  AlertTriangle, CheckCircle2, Activity, MapPin, Leaf, BarChart3, RefreshCw, Waves
} from 'lucide-angular';

declare const L: any;

interface Parcelle {
  id: number; name: string; surface: string; type: string;
  humidity: number; temp: number; lat: number; lng: number; status: string;
  image: string; ndvi: number; lastIrrigation: string;
}
interface Alert { id: number; type: 'warning' | 'critical' | 'info'; message: string; time: string; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NgClass, NgStyle, FormsModule, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('dashMap') dashMapEl!: ElementRef;

  readonly SearchIcon = Search;
  readonly DropletsIcon = Droplets;
  readonly WindIcon = Wind;
  readonly GaugeIcon = Gauge;
  readonly SunIcon = Sun;
  readonly CloudIcon = Cloud;
  readonly CloudRainIcon = CloudRain;
  readonly CloudSunIcon = CloudSun;
  readonly EyeIcon = Eye;
  readonly SproutIcon = Sprout;
  readonly BellIcon = Bell;
  readonly ArrowRightIcon = ArrowRight;
  readonly ZapIcon = Zap;
  readonly TrendingUpIcon = TrendingUp;
  readonly TrendingDownIcon = TrendingDown;
  readonly ThermometerIcon = Thermometer;
  readonly AlertTriangleIcon = AlertTriangle;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly ActivityIcon = Activity;
  readonly MapPinIcon = MapPin;
  readonly LeafIcon = Leaf;
  readonly BarChart3Icon = BarChart3;
  readonly RefreshCwIcon = RefreshCw;
  readonly WavesIcon = Waves;

  searchQuery = '';
  private map: any = null;
  selectedParcelleId: number | null = null;
  currentTime = new Date();
  private timer: any;
  private refreshTimer: any;
  animatedHumidity = 0;
  animatedTemp = 0;
  animatedWater = 0;
  activeTab: 'humidity' | 'temperature' | 'ndvi' = 'humidity';

  parcelles: Parcelle[] = [
    {
      id: 1, name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage',
      humidity: 65, temp: 32, lat: 36.720, lng: 3.050, status: 'ok',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=70',
      ndvi: 0.72, lastIrrigation: 'Aujourd\'hui 06:30'
    },
    {
      id: 2, name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers',
      humidity: 38, temp: 35, lat: 36.730, lng: 3.085, status: 'warning',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=70',
      ndvi: 0.58, lastIrrigation: 'Hier 18:00'
    },
    {
      id: 3, name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur',
      humidity: 42, temp: 37, lat: 36.712, lng: 3.020, status: 'critical',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=70',
      ndvi: 0.45, lastIrrigation: 'Il y a 2 jours'
    },
    {
      id: 4, name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes',
      humidity: 78, temp: 30, lat: 36.742, lng: 3.062, status: 'ok',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=70',
      ndvi: 0.81, lastIrrigation: 'Aujourd\'hui 07:00'
    },
  ];

  recentAlerts: Alert[] = [
    { id: 1, type: 'critical', message: 'Température critique — Champ de Blé (37°C)', time: 'Il y a 1h' },
    { id: 2, type: 'warning', message: 'Humidité faible — Oliveraie Est (38%)', time: 'Il y a 2h' },
    { id: 3, type: 'info', message: 'Irrigation terminée — Jardin Légumes', time: 'Il y a 5h' },
  ];

  humidityTrend = [62, 65, 68, 64, 59, 61, 65, 63, 60, 58, 55, 57, 60, 63];
  tempTrend = [28, 30, 32, 33, 35, 37, 36, 34, 33, 32, 31, 32, 33, 34];
  ndviTrend = [0.72, 0.70, 0.68, 0.65, 0.63, 0.62, 0.60, 0.61, 0.63, 0.65, 0.67, 0.68, 0.70, 0.72];

  weeklyLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  weeklyHumidity = [68, 65, 62, 58, 55, 60, 63];
  weeklyTemp = [30, 32, 34, 37, 36, 33, 31];

  get formattedDate(): string {
    return this.currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  get formattedTime(): string {
    return this.currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  get avgHumidity(): number {
    return Math.round(this.parcelles.reduce((a, p) => a + p.humidity, 0) / this.parcelles.length);
  }
  get maxTemp(): number { return Math.max(...this.parcelles.map(p => p.temp)); }
  get selectedParcelle(): Parcelle | null {
    return this.parcelles.find(p => p.id === this.selectedParcelleId) || null;
  }
  get filteredParcelles(): Parcelle[] {
    if (!this.searchQuery) return this.parcelles;
    const q = this.searchQuery.toLowerCase();
    return this.parcelles.filter(p => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q));
  }
  get criticalCount(): number { return this.parcelles.filter(p => p.status === 'critical').length; }
  get warningCount(): number { return this.parcelles.filter(p => p.status === 'warning').length; }

  getStatusClass(status: string): string {
    if (status === 'warning') return 'bg-amber-500/15 text-amber-600';
    if (status === 'critical') return 'bg-red-500/15 text-red-600';
    return 'bg-emerald-500/15 text-emerald-600';
  }
  getStatusDot(status: string): string {
    if (status === 'warning') return 'bg-amber-500';
    if (status === 'critical') return 'bg-red-500';
    return 'bg-emerald-500';
  }
  getStatusLabel(status: string): string {
    if (status === 'warning') return 'Attention';
    if (status === 'critical') return 'Critique';
    return 'Normal';
  }
  getHumidityColor(h: number): string {
    if (h < 40) return 'text-red-600';
    if (h < 55) return 'text-amber-500';
    return 'text-emerald-600';
  }
  getTempColor(t: number): string {
    if (t > 36) return 'text-red-600';
    if (t > 33) return 'text-amber-500';
    return 'text-sky-600';
  }
  getAlertBg(type: string): string {
    if (type === 'critical') return 'border-red-200 bg-red-50/80';
    if (type === 'warning') return 'border-amber-200 bg-amber-50/80';
    return 'border-blue-200 bg-blue-50/80';
  }
  getAlertDot(type: string): string {
    if (type === 'critical') return 'bg-red-500';
    if (type === 'warning') return 'bg-amber-500';
    return 'bg-blue-500';
  }
  getAlertText(type: string): string {
    if (type === 'critical') return 'text-red-700';
    if (type === 'warning') return 'text-amber-700';
    return 'text-blue-700';
  }

  getCircle(val: number, max: number = 100): number {
    const r = 38;
    const circumference = 2 * Math.PI * r;
    return circumference - (val / max) * circumference;
  }

  getSvgLinePath(values: number[]): string {
    const w = 280, h = 70;
    const max = Math.max(...values), min = Math.min(...values);
    const range = max - min || 1;
    const pts = values.map((v, i) => ({
      x: (i / (values.length - 1)) * w,
      y: h - ((v - min) / range) * (h - 10) - 5
    }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const cp1x = pts[i - 1].x + (pts[i].x - pts[i - 1].x) / 3;
      const cp2x = pts[i].x - (pts[i].x - pts[i - 1].x) / 3;
      d += ` C ${cp1x} ${pts[i - 1].y} ${cp2x} ${pts[i].y} ${pts[i].x} ${pts[i].y}`;
    }
    return d;
  }

  getSvgAreaPath(values: number[]): string {
    const w = 280, h = 70;
    const max = Math.max(...values), min = Math.min(...values);
    const range = max - min || 1;
    const pts = values.map((v, i) => ({
      x: (i / (values.length - 1)) * w,
      y: h - ((v - min) / range) * (h - 10) - 5
    }));
    let d = `M ${pts[0].x} ${h}`;
    d += ` L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const cp1x = pts[i - 1].x + (pts[i].x - pts[i - 1].x) / 3;
      const cp2x = pts[i].x - (pts[i].x - pts[i - 1].x) / 3;
      d += ` C ${cp1x} ${pts[i - 1].y} ${cp2x} ${pts[i].y} ${pts[i].x} ${pts[i].y}`;
    }
    d += ` L ${pts[pts.length - 1].x} ${h} Z`;
    return d;
  }

  getWeeklyBarH(val: number, data: number[]): string {
    const max = Math.max(...data);
    return `${(val / max) * 100}%`;
  }

  get activeChartData(): number[] {
    if (this.activeTab === 'temperature') return this.tempTrend;
    if (this.activeTab === 'ndvi') return this.ndviTrend.map(v => v * 100);
    return this.humidityTrend;
  }

  get activeChartLabel(): string {
    if (this.activeTab === 'temperature') return '°C';
    if (this.activeTab === 'ndvi') return 'NDVI×100';
    return '%';
  }

  get activeChartColor(): string {
    if (this.activeTab === 'temperature') return '#f59e0b';
    if (this.activeTab === 'ndvi') return '#16a34a';
    return '#3b82f6';
  }

  selectParcelle(p: Parcelle): void {
    this.selectedParcelleId = p.id;
    if (this.map) {
      this.map.setView([p.lat, p.lng], 15, { animate: true });
    }
  }

  ngOnInit(): void {
    this.timer = setInterval(() => { this.currentTime = new Date(); }, 1000);
    this.animateCounters();
  }

  private animateCounters(): void {
    const target = this.avgHumidity;
    const targetT = this.maxTemp;
    const step = 16;
    let h = 0, t = 0, w = 0;
    const interval = setInterval(() => {
      h = Math.min(h + 2, target);
      t = Math.min(t + 1, targetT);
      w = Math.min(w + 50, 1240);
      this.animatedHumidity = h;
      this.animatedTemp = t;
      this.animatedWater = w;
      if (h >= target && t >= targetT && w >= 1240) clearInterval(interval);
    }, step);
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initMap(), 200);
  }

  private initMap(): void {
    if (typeof L === 'undefined' || !this.dashMapEl) return;
    this.map = L.map(this.dashMapEl.nativeElement, {
      zoomControl: true, scrollWheelZoom: true,
    }).setView([36.724, 3.054], 13);

    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap', maxZoom: 19
    });
    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri', maxZoom: 19
    });
    osm.addTo(this.map);
    L.control.layers({ 'Carte': osm, 'Satellite': satellite }, {}).addTo(this.map);

    this.parcelles.forEach(p => {
      const color = p.status === 'critical' ? '#ef4444' : p.status === 'warning' ? '#f59e0b' : '#16a34a';
      const pulseColor = p.status === 'critical' ? 'rgba(239,68,68,0.3)' : p.status === 'warning' ? 'rgba(245,158,11,0.3)' : 'rgba(22,163,74,0.3)';
      const icon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:48px;height:48px;">
            <div style="position:absolute;inset:0;background:${pulseColor};border-radius:50%;animation:pulse 2s infinite;"></div>
            <div style="position:absolute;inset:6px;background:${color};border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
              <span style="color:white;font-size:11px;font-weight:800;">${p.humidity}%</span>
            </div>
          </div>`,
        iconSize: [48, 48], iconAnchor: [24, 24],
      });

      const marker = L.marker([p.lat, p.lng], { icon }).addTo(this.map);
      const statusLabel = p.status === 'critical' ? 'Critique' : p.status === 'warning' ? 'Attention' : 'Normal';
      const badgeColor = p.status === 'critical' ? '#ef4444' : p.status === 'warning' ? '#f59e0b' : '#16a34a';

      marker.bindPopup(`
        <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:200px;border-radius:12px;overflow:hidden;">
          <img src="${p.image}" style="width:100%;height:100px;object-fit:cover;margin-bottom:0;" />
          <div style="padding:10px 12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <p style="font-weight:800;font-size:13px;margin:0;">${p.name}</p>
              <span style="background:${badgeColor};color:white;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;">${statusLabel}</span>
            </div>
            <p style="font-size:11px;color:#666;margin:0 0 6px;">🌱 ${p.type} — ${p.surface}</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
              <div style="background:#f0fdf4;padding:5px 8px;border-radius:8px;">
                <div style="font-size:10px;color:#666;">💧 Humidité</div>
                <div style="font-size:14px;font-weight:800;color:#16a34a;">${p.humidity}%</div>
              </div>
              <div style="background:#fff7ed;padding:5px 8px;border-radius:8px;">
                <div style="font-size:10px;color:#666;">🌡️ Temp</div>
                <div style="font-size:14px;font-weight:800;color:#f59e0b;">${p.temp}°C</div>
              </div>
            </div>
            <div style="margin-top:6px;background:#f8fafc;padding:5px 8px;border-radius:8px;">
              <div style="font-size:10px;color:#666;">🛰️ NDVI</div>
              <div style="background:#e2e8f0;border-radius:4px;height:6px;margin-top:3px;">
                <div style="background:${badgeColor};width:${p.ndvi * 100}%;height:100%;border-radius:4px;"></div>
              </div>
              <div style="font-size:11px;font-weight:700;color:#334155;margin-top:2px;">${p.ndvi.toFixed(2)}</div>
            </div>
          </div>
        </div>`, { maxWidth: 240, className: 'farm-popup' }
      );
      marker.on('click', () => { this.selectedParcelleId = p.id; });
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    clearInterval(this.refreshTimer);
    if (this.map) { this.map.remove(); this.map = null; }
  }
}
