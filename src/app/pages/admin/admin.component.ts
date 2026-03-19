import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import {
  LucideAngularModule, Users, MapPin, Phone, Mail, Edit2, Eye, Search, Filter,
  ChevronRight, Shield, Plus, CheckCircle, XCircle, Clock, Leaf, BarChart3, Map
} from 'lucide-angular';

export interface Farmer {
  id: number; name: string; email: string; phone: string; country: string;
  region: string; parcelles: number; totalArea: string; status: 'active' | 'inactive' | 'pending';
  joinDate: string; lastActivity: string; lat: number; lng: number;
  crops: string[]; ndvi: number; waterUsage: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [NgClass, FormsModule, RouterLink, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './admin.component.html',
})
export class AdminComponent {
  readonly UsersIcon = Users; readonly MapPinIcon = MapPin; readonly PhoneIcon = Phone;
  readonly MailIcon = Mail; readonly EditIcon = Edit2; readonly EyeIcon = Eye;
  readonly SearchIcon = Search; readonly FilterIcon = Filter;
  readonly ChevronRightIcon = ChevronRight; readonly ShieldIcon = Shield;
  readonly PlusIcon = Plus; readonly CheckIcon = CheckCircle; readonly XIcon = XCircle;
  readonly ClockIcon = Clock; readonly LeafIcon = Leaf; readonly BarChart3Icon = BarChart3;
  readonly MapIcon = Map;

  searchQuery = '';
  filterStatus: 'all' | 'active' | 'inactive' | 'pending' = 'all';
  selectedFarmer: Farmer | null = null;
  showEditModal = false;
  editForm: Partial<Farmer> = {};

  farmers: Farmer[] = [
    { id: 1, name: 'Ahmed Benali', email: 'ahmed.benali@farm.dz', phone: '+213 555 12 34 56', country: 'Algérie', region: 'Tizi Ouzou', parcelles: 4, totalArea: '12.5 ha', status: 'active', joinDate: '15 Jan 2024', lastActivity: 'Il y a 2h', lat: 36.72, lng: 3.87, crops: ['Tomates', 'Blé', 'Olivier'], ndvi: 0.76, waterUsage: '1 200 L/j' },
    { id: 2, name: 'Fatima Khelifi', email: 'fatima.k@agri.tn', phone: '+216 98 765 432', country: 'Tunisie', region: 'Sfax', parcelles: 2, totalArea: '6.8 ha', status: 'active', joinDate: '3 Mar 2024', lastActivity: 'Il y a 1j', lat: 34.74, lng: 10.76, crops: ['Oliviers', 'Amandiers'], ndvi: 0.81, waterUsage: '800 L/j' },
    { id: 3, name: 'Youssef Alami', email: 'y.alami@farmma.ma', phone: '+212 661 234 567', country: 'Maroc', region: 'Meknès', parcelles: 3, totalArea: '9.2 ha', status: 'active', joinDate: '20 Fév 2024', lastActivity: 'Il y a 3h', lat: 33.89, lng: -5.55, crops: ['Blé', 'Vigne', 'Agrumes'], ndvi: 0.68, waterUsage: '1 050 L/j' },
    { id: 4, name: 'Marie Dupont', email: 'marie.d@domaine.fr', phone: '+33 6 78 90 12 34', country: 'France', region: 'Bordeaux', parcelles: 5, totalArea: '22.0 ha', status: 'active', joinDate: '10 Jan 2024', lastActivity: 'Il y a 5h', lat: 44.84, lng: -0.58, crops: ['Vigne', 'Maïs', 'Tournesol'], ndvi: 0.79, waterUsage: '2 400 L/j' },
    { id: 5, name: 'Karim Hassan', email: 'k.hassan@nile.eg', phone: '+20 100 234 5678', country: 'Egypte', region: 'Giza', parcelles: 6, totalArea: '18.3 ha', status: 'pending', joinDate: '1 Mar 2025', lastActivity: 'Il y a 2j', lat: 29.97, lng: 31.13, crops: ['Coton', 'Blé', 'Lentilles'], ndvi: 0.62, waterUsage: '3 100 L/j' },
    { id: 6, name: 'Pedro García', email: 'p.garcia@campo.es', phone: '+34 612 345 678', country: 'Espagne', region: 'Séville', parcelles: 3, totalArea: '11.5 ha', status: 'inactive', joinDate: '5 Jun 2023', lastActivity: 'Il y a 14j', lat: 37.39, lng: -5.99, crops: ['Oliviers', 'Orangers'], ndvi: 0.55, waterUsage: '950 L/j' },
    { id: 7, name: 'Nour Bouhamed', email: 'nour.b@farm.dz', phone: '+213 661 99 88 77', country: 'Algérie', region: 'Annaba', parcelles: 2, totalArea: '5.4 ha', status: 'active', joinDate: '18 Avr 2024', lastActivity: 'Il y a 30min', lat: 36.89, lng: 7.76, crops: ['Légumes', 'Fraises'], ndvi: 0.83, waterUsage: '640 L/j' },
    { id: 8, name: 'Salma Trabelsi', email: 'salma.t@terra.tn', phone: '+216 55 678 901', country: 'Tunisie', region: 'Tunis', parcelles: 1, totalArea: '3.1 ha', status: 'pending', joinDate: '2 Fév 2025', lastActivity: 'Il y a 5j', lat: 36.81, lng: 10.18, crops: ['Fleurs', 'Aromates'], ndvi: 0.72, waterUsage: '380 L/j' },
  ];

  get filtered(): Farmer[] {
    return this.farmers.filter(f => {
      const matchSearch = !this.searchQuery ||
        f.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        f.country.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        f.region.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchStatus = this.filterStatus === 'all' || f.status === this.filterStatus;
      return matchSearch && matchStatus;
    });
  }

  get stats() {
    return {
      total: this.farmers.length,
      active: this.farmers.filter(f => f.status === 'active').length,
      pending: this.farmers.filter(f => f.status === 'pending').length,
      totalParcelles: this.farmers.reduce((s, f) => s + f.parcelles, 0),
    };
  }

  getStatusClass(status: string): string {
    const m: Record<string, string> = {
      active: 'bg-emerald-100 text-emerald-700', inactive: 'bg-slate-100 text-slate-500', pending: 'bg-amber-100 text-amber-700'
    };
    return m[status] || m['inactive'];
  }
  getStatusLabel(status: string): string {
    const m: Record<string, string> = { active: 'Actif', inactive: 'Inactif', pending: 'En attente' };
    return m[status] || status;
  }
  getNdviColor(ndvi: number): string {
    if (ndvi >= 0.75) return 'text-emerald-600'; if (ndvi >= 0.60) return 'text-amber-500'; return 'text-red-500';
  }
  getNdviBar(ndvi: number): string { return `${ndvi * 100}%`; }

  openDetail(f: Farmer): void { this.selectedFarmer = f; }
  closeDetail(): void { this.selectedFarmer = null; }

  openEdit(f: Farmer): void {
    this.editForm = { ...f };
    this.showEditModal = true;
  }
  saveEdit(): void {
    if (this.editForm.id) {
      const idx = this.farmers.findIndex(f => f.id === this.editForm.id);
      if (idx !== -1) this.farmers[idx] = { ...this.farmers[idx], ...this.editForm } as Farmer;
    }
    this.showEditModal = false;
    this.editForm = {};
  }
  cancelEdit(): void { this.showEditModal = false; this.editForm = {}; }

  toggleStatus(f: Farmer): void {
    f.status = f.status === 'active' ? 'inactive' : 'active';
  }
}
