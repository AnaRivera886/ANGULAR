import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Lista de Usuarios</h2>

    <ul *ngIf="users.length > 0; else loading">
      <li *ngFor="let u of users">
        {{ u.id }} — {{ u.name }} ({{ u.email }})
      </li>
    </ul>

    <ng-template #loading>
      <p>Cargando datos...</p>
    </ng-template>
  `
})
export class UsersComponent {
  private api = inject(ApiService);

  users: any[] = [];

  constructor() {
    this.api.getUsers().subscribe((data: any[]) => {
      this.users = data;
    });

  }
}
