import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

interface AuthResponse {
  id: string;
  name: string;
  email: string;
  token: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {

  private API_BASE_URL = 'http://localhost:8087/api/v1/auth';
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  private hasToken(): boolean {
    return !!localStorage.getItem('authToken');
  }

  get isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  private setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
    this.isLoggedInSubject.next(true);
  }

  private clearAuthToken(): void {
    localStorage.removeItem('authToken');
    this.isLoggedInSubject.next(false);
  }

  registerUser(userData: any): Observable<string> {
    return this.http.post(`${this.API_BASE_URL}/register/user`, userData, { responseType: 'text' })
      .pipe(
        catchError(this.handleError)
      );
  }

  registerAgent(agentData: any): Observable<string> {
    return this.http.post(`${this.API_BASE_URL}/register/agent`, agentData, { responseType: 'text' })
      .pipe(
        catchError(this.handleError)
      );
  }

  loginUser(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_BASE_URL}/login/user`, { email, password })
      .pipe(
        tap(response => {
          this.setAuthToken(response.token);
          localStorage.setItem('userId', response.id);
          localStorage.setItem('userName', response.name);
          localStorage.setItem('userEmail', response.email);
        }),
        catchError(this.handleError)
      );
  }

  loginAgent(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_BASE_URL}/login/agent`, { email, password })
      .pipe(
        tap(response => {
          this.setAuthToken(response.token);
          localStorage.setItem('userId', response.id);
          localStorage.setItem('userName', response.name);
          localStorage.setItem('userEmail', response.email);
          localStorage.setItem('userRole', response.role || 'Unknown');
        }),
        catchError(this.handleError)
      );
  }

  logout(): void {
    this.clearAuthToken();
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']); // Redirect to login page
  }

  getHotelAgentTest(): Observable<string> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(`${this.API_BASE_URL}/hotel_agent/test`, { headers, responseType: 'text' })
      .pipe(
        catchError(this.handleError)
      );
  }

  getUserTest(): Observable<string> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(`${this.API_BASE_URL}/user/test`, { headers, responseType: 'text' })
      .pipe(
        catchError(this.handleError)
      );
  }

  updateUserProfile(userId: string, profileData: any): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    let params = new URLSearchParams();
    params.set('name', profileData.name);
    params.set('email', profileData.email);

    return this.http.put(`${this.API_BASE_URL}/user/profile/${userId}?${params.toString()}`, {}, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side errors
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side errors
      if (typeof error.error === 'string' && error.error) {
        errorMessage = error.error;
      } else {
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.error.message || error.message}`;
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}