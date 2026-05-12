import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class HotelApiService {
  private readonly API_BASE_URL = 'http://localhost:8087/api/v1/hotel';
  private readonly FLIGHT_API_BASE_URL = 'http://localhost:8087/api/v1/flight';
  private readonly REVIEW_API_BASE_URL = 'http://localhost:8087/api/v1/review';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') || '';
    
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getAverageHotelRating(hotelId: string): Observable<number> {
    const url = `${this.REVIEW_API_BASE_URL}/reviews/hotel/${hotelId}/average-rating`;
    return this.http.get<number>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching hotel rating:', err);
        return of(0);
      })
    );
  }

  getAverageFlightRating(flightId: string): Observable<number> {
    const url = `${this.REVIEW_API_BASE_URL}/reviews/flight/${flightId}/average-rating`;
    return this.http.get<number>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching flight rating:', err);
        return of(0);
      })
    );
  }

  getAveragePackageRating(packageId: string): Observable<number> {
    const url = `${this.REVIEW_API_BASE_URL}/reviews/package/${packageId}/average-rating`;
    return this.http.get<number>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching package rating:', err);
        return of(0);
      })
    );
  }

  searchHotels(location: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/hotel/search?location=${encodeURIComponent(location)}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error searching hotels:', err);
        return throwError(() => new Error('Failed to fetch hotels'));
      })
    );
  }

  getHotelImages(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel_agent/hotel/${hotelId}/images`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching hotel images:', err);
        return throwError(() => new Error('Failed to fetch hotel images'));
      })
    );
  }

  viewRooms(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/hotel/viewrooms?hotelId=${hotelId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching rooms:', err);
        return throwError(() => new Error('Failed to fetch rooms'));
      })
    );
  }

  getHotelDetails(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/hotel/id?id=${hotelId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        // Match React: throw error if not found
        console.error('Error fetching hotel details:', err);
        return throwError(() => new Error('Failed to fetch hotel details'));
      })
    );
  }

  getHotelById(id: string): Observable<any> {
    // Match React: use the same endpoint as getHotelDetails
    return this.getHotelDetails(id);
  }

  getRoomImages(roomId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/hotel_agent/room/${roomId}/images`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching room images:', err);
        return throwError(() => new Error('Failed to fetch room images'));
      })
    );
  }

  getRoomById(id: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/room/id?id=${id}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching room details:', err);
        return throwError(() => new Error('Failed to fetch room details'));
      })
    );
  }

  checkout(userId: string, hotelId: string, roomId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/hotel/checkout?userId=${userId}&hotelId=${hotelId}&roomId=${roomId}`;
    return this.http.post<any>(url, {}, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error during checkout:', err);
        return throwError(() => new Error('Checkout failed'));
      })
    );
  }

  searchFlights(origin: string, destination: string, departureDate: string): Observable<any> {
    const url = `${this.FLIGHT_API_BASE_URL}/user/flight/search?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&departureDate=${departureDate}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error searching flights:', err);
        return throwError(() => new Error('Failed to fetch flights'));
      })
    );
  }

  checkoutFlight(userId: string, flightId: string): Observable<any> {
    const url = `${this.FLIGHT_API_BASE_URL}/user/flight/checkout?userId=${userId}&flightId=${flightId}`;
    return this.http.post<any>(url, {}, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error during flight checkout:', err);
        return throwError(() => new Error('Flight checkout failed'));
      })
    );
  }
}
