import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { LucideAngularModule, Save, Pencil, X } from 'lucide-angular';

interface User { name: string; role: string; }

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, NgClass, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './settings.component.html',
})
export class SettingsComponent {
  readonly SaveIcon = Save;
  readonly PencilIcon = Pencil;
  readonly XIcon = X;

  humidityThreshold = 40;
  irrigationDuration = 15;
  toastMessage = '';

  users: User[] = [
    { name: 'Ahmed Ben Ali', role: 'Admin' },
    { name: 'Fatma Khaldi', role: 'Agriculteur' },
    { name: 'Mohamed Trabelsi', role: 'Agriculteur' },
  ];
  editingIndex: number | null = null;
  editForm: User = { name: '', role: '' };

  showToast(msg: string): void {
    this.toastMessage = msg;
    setTimeout(() => { this.toastMessage = ''; }, 3000);
  }

  handleSaveParams(): void {
    this.showToast(`Paramètres sauvegardés ! Seuil: ${this.humidityThreshold}%, Durée: ${this.irrigationDuration}min`);
  }

  startEdit(i: number): void {
    this.editingIndex = i;
    this.editForm = { ...this.users[i] };
  }

  saveEdit(): void {
    if (this.editingIndex === null) return;
    if (!this.editForm.name.trim()) { this.showToast('Le nom est requis'); return; }
    this.users[this.editingIndex] = { ...this.editForm };
    this.showToast(`Utilisateur "${this.editForm.name}" modifié`);
    this.editingIndex = null;
  }

  cancelEdit(): void { this.editingIndex = null; }
}
