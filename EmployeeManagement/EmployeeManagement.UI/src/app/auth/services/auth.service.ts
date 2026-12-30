import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthResponse, LoginRequest, UserData } from '../models/auth.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private url = "https://localhost:7212/api/Auth/"

  login(user:LoginRequest):Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.url+"Login", user, {withCredentials:true});
  }

  getCurrentUser() : Observable<UserData>{
    return this.http.get<UserData>(this.url+"Me");
  }

  logout() : Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.url+"Logout", null);
  }
}
