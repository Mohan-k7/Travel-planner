import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FlightAgentApiService {

  private API_BASE_URL = 'http://localhost:8087/api/v1';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    let headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    // Add any other required headers here, e.g.,
    // headers = headers.set('X-Custom-Header', 'value');
    return headers;
  }

  getFlightIds(agentId: string): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.get<any>(`${this.API_BASE_URL}/auth/flight_agent/getFlightIds/${agentId}`, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  getFlightBookings(flightId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/flight/flight_agent/booking/byFlightId/${flightId}`, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  addFlight(agentId: string, flightData: any): Observable<string> {
    const headers = this.getAuthHeaders();
    return this.http.post<string>(`${this.API_BASE_URL}/flight/flight_agent/addflight/${agentId}`, flightData, { headers, responseType: 'text' as 'json' })
      .pipe(
        catchError(this.handleError)
      );
  }

  getFlightDetails(flightId: string): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.get<any>(`${this.API_BASE_URL}/flight/both/flight/viewflight?flightId=${flightId}`, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  getAgentSupportTickets(agentId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/support/agent/support-tickets/${agentId}`, { headers })
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('Error occurred', error);
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else if (typeof error.error === 'string') {
      // Server-side error (string)
      errorMessage = `Error: ${error.error}`;
    }
     else {
      // Server-side error (object)
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}