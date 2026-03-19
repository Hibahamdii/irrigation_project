import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { LucideAngularModule, Eye, EyeOff, Leaf, Lock, User } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, NgClass, LucideAngularModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  readonly EyeIcon = Eye;
  readonly EyeOffIcon = EyeOff;
  readonly LeafIcon = Leaf;
  readonly LockIcon = Lock;
  readonly UserIcon = User;

  email = '';
  password = '';
  isSignUp = false;
  showPassword = false;
  loading = false;

  handleSubmit(): void {
    this.loading = true;
    setTimeout(() => { this.loading = false; }, 1500);
  }
}
