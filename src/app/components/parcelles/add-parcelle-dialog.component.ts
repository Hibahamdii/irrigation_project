import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { LucideAngularModule, X, ImagePlus } from 'lucide-angular';

export interface NewParcelleData {
  name: string;
  surface: string;
  type: string;
  humidity: number;
  temp: number;
  image?: string;
}

@Component({
  selector: 'app-add-parcelle-dialog',
  standalone: true,
  imports: [FormsModule, NgClass, LucideAngularModule],
  templateUrl: './add-parcelle-dialog.component.html',
})
export class AddParcelleDialogComponent {
  @Input() open = false;
  @Output() openChange = new EventEmitter<boolean>();
  @Output() add = new EventEmitter<NewParcelleData>();

  readonly XIcon = X;
  readonly ImagePlusIcon = ImagePlus;

  name = '';
  surface = '';
  type = '';
  humidity = 60;
  temp = 28;
  previewImage: string | null = null;

  cultureTypes = ['Maraîchage', 'Oliviers', 'Blé dur', 'Légumes', 'Agrumes', 'Vignes'];

  get canSubmit(): boolean {
    return !!this.name && !!this.surface && !!this.type;
  }

  close(): void {
    this.openChange.emit(false);
  }

  handleImage(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewImage = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  handleSubmit(): void {
    if (!this.canSubmit) return;
    this.add.emit({
      name: this.name,
      surface: this.surface,
      type: this.type,
      humidity: this.humidity,
      temp: this.temp,
      image: this.previewImage || undefined,
    });
    this.name = '';
    this.surface = '';
    this.type = '';
    this.humidity = 60;
    this.temp = 28;
    this.previewImage = null;
    this.close();
  }
}
