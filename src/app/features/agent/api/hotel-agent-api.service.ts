import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class HotelAgentService {

  private API_BASE_URL = 'http://localhost:8087/api/v1';

  constructor(private http: HttpClient) { }

  private getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  private createHeaders(): HttpHeaders {
    const token = this.getAuthToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => new Error(error.message || 'API error'));
  }

  getHotelId(agentId: string): Observable<number> {
    const headers = this.createHeaders();
    return this.http.get<number>(`${this.API_BASE_URL}/auth/hotel_agent/getHotelId/${agentId}`, { headers })
      .pipe(catchError(this.handleError));
  }

  getHotelDetails(hotelId: number): Observable<any> {
    const headers = this.createHeaders();
    return this.http.get<any>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/id?id=${hotelId}`, { headers })
      .pipe(catchError(this.handleError));
  }

  getHotelBookings(hotelId: number): Observable<any[]> {
    const headers = this.createHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/hotel/hotel_agent/booking/byHotelId/${hotelId}`, { headers })
      .pipe(
        catchError(error => {
          if (error.status === 404) {
            return new Observable<any[]>(observer => {
              observer.next([]);
              observer.complete();
            });
          }
          return this.handleError(error);
        })
      );
  }

  addRoom(hotelId: number, roomData: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post<any>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/addroom?hotelId=${hotelId}`, roomData, { headers })
      .pipe(catchError(this.handleError));
  }

  deleteRoom(roomId: number, hotelId: number): Observable<any> {
    const headers = this.createHeaders();
    return this.http.delete(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/deleteroom?roomId=${roomId}&hotelId=${hotelId}`, { headers, responseType: 'text' })
      .pipe(catchError(this.handleError));
  }

  addHotel(agentId: string, hotelData: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post<any>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/addhotel/${agentId}`, hotelData, { headers })
      .pipe(catchError(this.handleError));
  }

  deleteHotel(hotelId: number): Observable<any> {
    const headers = this.createHeaders();
    return this.http.delete(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}`, { headers })
      .pipe(catchError(this.handleError));
  }

  uploadHotelImages(hotelId: number, files: File[]): Observable<any> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    return this.http.post<any>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images`, formData, { headers })
      .pipe(catchError(this.handleError));
  }

  getHotelImages(hotelId: number): Observable<any[]> {
    const headers = this.createHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images`, { headers })
      .pipe(catchError(this.handleError));
  }

  deleteHotelImage(hotelId: number, imageId: number): Observable<boolean> {
    const headers = this.createHeaders();
    return this.http.delete<boolean>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images/${imageId}`, { headers })
      .pipe(catchError(this.handleError));
  }

  getRoomImages(roomId: number): Observable<any[]> {
    const headers = this.createHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/hotel/hotel_agent/room/${roomId}/images`, { headers })
      .pipe(catchError(this.handleError));
  }

  uploadRoomImages(roomId: number, files: File[]): Observable<any> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    return this.http.post<any>(`${this.API_BASE_URL}/hotel/hotel_agent/${roomId}/hotel/images`, formData, { headers })
      .pipe(catchError(this.handleError));
  }

  deleteRoomImage(roomId: number, imageId: number): Observable<boolean> {
    const headers = this.createHeaders();
    return this.http.delete<boolean>(`${this.API_BASE_URL}/hotel/hotel_agent/${roomId}/hotel/images/${imageId}`, { headers })
      .pipe(catchError(this.handleError));
  }

  getAgentSupportTickets(agentId: string): Observable<any[]> {
    const headers = this.createHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/support/agent/support-tickets/${agentId}`, { headers })
      .pipe(catchError(this.handleError));
  }
}