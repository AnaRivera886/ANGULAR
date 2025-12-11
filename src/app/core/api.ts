import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  // Ejemplo: obtener datos
  getUsers() {
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users');
  }

}
