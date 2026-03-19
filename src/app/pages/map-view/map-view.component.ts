import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { LucideAngularModule, MapPin, Layers, Sprout, Droplets, Thermometer, Navigation, ArrowLeft } from 'lucide-angular';

declare const L: any;

interface Parcelle {
  id: number; name: string; surface: string; type: string;
  humidity: number; temp: number; lat: number; lng: number; status: string;
  image: string; ndvi: number; lastIrrigation: string; area: string;
}

@Component({
  selector: 'app-map-view',
  standalone: true,
  imports: [NgClass, RouterLink, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './map-view.component.html',
})
export class MapViewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;

  readonly MapPinIcon = MapPin;
  readonly LayersIcon = Layers;
  readonly SproutIcon = Sprout;
  readonly DropletsIcon = Droplets;
  readonly ThermometerIcon = Thermometer;
  readonly NavigationIcon = Navigation;
  readonly ArrowLeftIcon = ArrowLeft;

  selected: number | null = null;
  private map: any = null;
  private markers: any[] = [];

  parcelles: Parcelle[] = [
    {
      id: 1, name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage',
      humidity: 65, temp: 32, lat: 36.720, lng: 3.050, status: 'ok',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=70',
      ndvi: 0.72, lastIrrigation: 'Aujourd\'hui 06:30', area: 'Zone Nord'
    },
    {
      id: 2, name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers',
      humidity: 38, temp: 35, lat: 36.730, lng: 3.085, status: 'warning',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=70',
      ndvi: 0.58, lastIrrigation: 'Hier 18:00', area: 'Zone Est'
    },
    {
      id: 3, name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur',
      humidity: 42, temp: 37, lat: 36.712, lng: 3.020, status: 'critical',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=70',
      ndvi: 0.45, lastIrrigation: 'Il y a 2 jours', area: 'Zone Centrale'
    },
    {
      id: 4, name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes',
      humidity: 78, temp: 30, lat: 36.742, lng: 3.062, status: 'ok',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=70',
      ndvi: 0.81, lastIrrigation: 'Aujourd\'hui 07:00', area: 'Zone Sud'
    },
  ];

  get selectedParcelle(): Parcelle | null {
    return this.parcelles.find(p => p.id === this.selected) || null;
  }

  getStatusLabel(status: string): string {
    if (status === 'warning') return 'Attention';
    if (status === 'critical') return 'Critique';
    return 'Normal';
  }

  getStatusColor(status: string): string {
    if (status === 'critical') return '#ef4444';
    if (status === 'warning') return '#f59e0b';
    return '#16a34a';
  }

  getHumidityColor(h: number): string {
    if (h < 40) return 'text-red-600';
    if (h < 55) return 'text-amber-500';
    return 'text-emerald-600';
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initMap(), 100);
  }

  private initMap(): void {
    if (typeof L === 'undefined') return;

    this.map = L.map(this.mapContainer.nativeElement, {
      zoomControl: false,
    }).setView([36.724, 3.054], 13);

    L.control.zoom({ position: 'topright' }).addTo(this.map);

    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap', maxZoom: 19
    });
    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri', maxZoom: 19
    });
    const topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenTopoMap', maxZoom: 17
    });

    osmLayer.addTo(this.map);
    L.control.layers(
      { '🗺 Carte': osmLayer, '🛰 Satellite': satelliteLayer, '⛰ Topographie': topoLayer },
      {}
    ).addTo(this.map);

    this.parcelles.forEach(p => {
      const color = this.getStatusColor(p.status);
      const statusLabel = this.getStatusLabel(p.status);
      const pulseColor = p.status === 'critical' ? 'rgba(239,68,68,0.25)' : p.status === 'warning' ? 'rgba(245,158,11,0.25)' : 'rgba(22,163,74,0.25)';

      const icon = L.divIcon({
        className: '',
        html: `
          <div style="position:relative;width:54px;height:54px;cursor:pointer;">
            <div style="position:absolute;inset:-8px;background:${pulseColor};border-radius:50%;animation:pulse-ring 2s infinite;"></div>
            <div style="position:absolute;inset:0;background:${color};border-radius:50%;border:3px solid white;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:flex;flex-direction:column;align-items:center;justify-content:center;">
              <span style="color:white;font-size:11px;font-weight:900;line-height:1;">${p.humidity}%</span>
              <span style="color:rgba(255,255,255,0.75);font-size:8px;line-height:1.2;">HUM</span>
            </div>
          </div>`,
        iconSize: [54, 54], iconAnchor: [27, 27],
      });

      const marker = L.marker([p.lat, p.lng], { icon }).addTo(this.map);

      marker.bindPopup(`
        <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:220px;border-radius:14px;overflow:hidden;">
          <div style="position:relative;">
            <img src="${p.image}" style="width:100%;height:110px;object-fit:cover;display:block;" />
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.55),transparent);"></div>
            <span style="position:absolute;bottom:8px;left:10px;color:white;font-weight:800;font-size:13px;">${p.name}</span>
            <span style="position:absolute;top:8px;right:8px;background:${color};color:white;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;">${statusLabel}</span>
          </div>
          <div style="padding:10px 12px;background:white;">
            <p style="font-size:11px;color:#64748b;margin:0 0 8px;">📍 ${p.area} — 🌱 ${p.type} (${p.surface})</p>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">
              <div style="background:#f0fdf4;padding:5px;border-radius:8px;text-align:center;">
                <div style="font-size:13px;font-weight:900;color:#16a34a;">${p.humidity}%</div>
                <div style="font-size:9px;color:#64748b;">Humidité</div>
              </div>
              <div style="background:#fff7ed;padding:5px;border-radius:8px;text-align:center;">
                <div style="font-size:13px;font-weight:900;color:#f59e0b;">${p.temp}°C</div>
                <div style="font-size:9px;color:#64748b;">Temp.</div>
              </div>
              <div style="background:#f0f9ff;padding:5px;border-radius:8px;text-align:center;">
                <div style="font-size:13px;font-weight:900;color:#0ea5e9;">${p.ndvi.toFixed(2)}</div>
                <div style="font-size:9px;color:#64748b;">NDVI</div>
              </div>
            </div>
            <div style="background:#f8fafc;padding:6px 8px;border-radius:8px;font-size:10px;color:#64748b;">
              💧 Irrigation : <b style="color:#0369a1;">${p.lastIrrigation}</b>
            </div>
          </div>
        </div>`, { maxWidth: 260, className: 'farm-popup' }
      );

      marker.on('click', () => { this.selected = p.id; });
      this.markers.push({ id: p.id, marker });
    });
  }

  selectParcelle(id: number): void {
    this.selected = id;
    const p = this.parcelles.find(x => x.id === id);
    if (p && this.map) {
      this.map.setView([p.lat, p.lng], 15, { animate: true });
      const m = this.markers.find(x => x.id === id);
      if (m) m.marker.openPopup();
    }
  }

  fitAll(): void {
    if (!this.map) return;
    const bounds = L.latLngBounds(this.parcelles.map(p => [p.lat, p.lng]));
    this.map.fitBounds(bounds, { padding: [40, 40], animate: true });
    this.selected = null;
  }

  ngOnDestroy(): void {
    if (this.map) { this.map.remove(); }
  }
}
