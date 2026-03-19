import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, NgStyle } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { AddParcelleDialogComponent, NewParcelleData } from '../../components/parcelles/add-parcelle-dialog.component';
import { LucideAngularModule, ImagePlus, Trash2 } from 'lucide-angular';

interface ParcelleData {
  id: number;
  name: string;
  surface: string;
  type: string;
  humidity: number;
  temp: number;
  image?: string;
}

const IMG_URLS = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=60',
  'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?w=800&q=60',
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=60',
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=60',
];

@Component({
  selector: 'app-parcelles',
  standalone: true,
  imports: [RouterLink, NgClass, NgStyle, DashboardLayoutComponent, AddParcelleDialogComponent, LucideAngularModule],
  templateUrl: './parcelles.component.html',
})
export class ParcellesComponent {
  readonly ImagePlusIcon = ImagePlus;
  readonly Trash2Icon = Trash2;

  addOpen = false;

  parcelles: ParcelleData[] = [
    { id: 1, name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage', humidity: 65, temp: 32 },
    { id: 2, name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers', humidity: 38, temp: 35 },
    { id: 3, name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur', humidity: 42, temp: 37 },
    { id: 4, name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes', humidity: 78, temp: 30 },
  ];

  getImage(p: ParcelleData, i: number): string {
    return p.image || IMG_URLS[i % IMG_URLS.length];
  }

  handleDelete(id: number): void {
    this.parcelles = this.parcelles.filter(p => p.id !== id);
  }

  handleAdd(data: NewParcelleData): void {
    const newId = Math.max(...this.parcelles.map(p => p.id), 0) + 1;
    this.parcelles = [...this.parcelles, { ...data, id: newId }];
  }

  handleImageUpdate(id: number, event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.parcelles = this.parcelles.map(p =>
        p.id === id ? { ...p, image: e.target?.result as string } : p
      );
    };
    reader.readAsDataURL(file);
  }
}
