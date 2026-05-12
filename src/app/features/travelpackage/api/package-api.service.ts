
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PackageApiService {
  private readonly API_BASE_URL = 'http://localhost:8087/api/v1';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  searchPackages(origin: string, destination: string, departureDate: string): Observable<any> {
    const url = `${this.API_BASE_URL}/package/user/search?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&departureDate=${departureDate}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error searching packages:', err);
        return throwError(() => new Error('Failed to fetch packages'));
      })
    );
  }

  getPackageDetails(packageId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/package/user/viewpackage?packageId=${packageId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching package details:', err);
        return throwError(() => new Error('Failed to fetch package details'));
      })
    );
  }

  viewFlight(flightId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/flight/user/flight/viewflight?flightId=${flightId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching flight details:', err);
        return throwError(() => new Error('Failed to fetch flight details'));
      })
    );
  }

  checkout(userId: string, packageId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/package/user/checkout?userId=${userId}&packageId=${packageId}`;
    return this.http.post<any>(url, {}, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error during checkout:', err);
        return throwError(() => new Error('Checkout failed'));
      })
    );
  }


  // Get hotel details by hotelId
  getHotelById(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel/user/hotel/id?id=${hotelId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching hotel details:', err);
        return throwError(() => new Error('Failed to fetch hotel details'));
      })
    );
  }

  // Get hotel images by hotelId
  getHotelImages(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching hotel images:', err);
        return throwError(() => new Error('Failed to fetch hotel images'));
      })
    );
  }

  // Get room details by roomId
  getRoomById(roomId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel/user/room/id?id=${roomId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching room details:', err);
        return throwError(() => new Error('Failed to fetch room details'));
      })
    );
  }

  // Get room images by roomId
  getRoomImages(roomId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel/hotel_agent/room/${roomId}/images`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching room images:', err);
        return throwError(() => new Error('Failed to fetch room images'));
      })
    );
  }

  // Get reviews by packageId
  getReviewsByPackage(packageId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/review/reviews/package/${packageId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching package reviews:', err);
        return throwError(() => new Error('Failed to fetch package reviews'));
      })
    );
  }
}