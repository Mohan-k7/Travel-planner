import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingApiService {
  private readonly API_BASE_URL = 'http://localhost:8087/api/v1';

  constructor(private http: HttpClient) {}

  getPaidBookings(userId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    const url = `${this.API_BASE_URL}/hotel/user/booking/viewpaid/${userId}`;

    return this.http.get<any[]>(url, { headers }).pipe(
      catchError(err => {
        if (err.status === 404) return of([]);
        console.error('Error fetching paid bookings:', err);
        return throwError(() => new Error('Failed to fetch paid bookings'));
      })
    );
  }

  getPendingBookings(userId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    const url = `${this.API_BASE_URL}/hotel/user/booking/viewpending/${userId}`;

    return this.http.get<any[]>(url, { headers }).pipe(
      catchError(err => {
        if (err.status === 404) return of([]);
        console.error('Error fetching pending bookings:', err);
        return throwError(() => new Error('Failed to fetch pending bookings'));
      })
    );
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}
