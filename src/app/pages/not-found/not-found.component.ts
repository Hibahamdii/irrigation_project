import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="flex min-h-screen items-center justify-center bg-muted">
      <div class="text-center">
        <h1 class="mb-4 text-4xl font-bold">404</h1>
        <p class="mb-4 text-xl text-muted-foreground">Page non trouvée</p>
        <a routerLink="/" class="text-primary underline hover:text-primary/90">Retour à l'accueil</a>
      </div>
    </div>
  `,
})
export class NotFoundComponent {}
