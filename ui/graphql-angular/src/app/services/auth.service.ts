import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  // Import HttpClient
//import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 private apiUrl = 'http://localhost:8080/auth'; // Spring Boot Auth Endpoint

   constructor(private http: HttpClient) {}

   login(userName: string, password: string) {
     return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { userName, password });
   }

   storeToken(token: string) {
     localStorage.setItem('jwt-token', token);
   }

   getToken(): string | null {
     return localStorage.getItem('jwt-token');
   }

   logout() {
     localStorage.removeItem('jwt-token');
   }
}
