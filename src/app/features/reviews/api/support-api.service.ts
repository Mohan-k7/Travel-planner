import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SupportApiService {
  private readonly API_BASE_URL = 'http://localhost:8087/api/v1/support';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  submitSupportTicket(bookingId: string, issueText: string, userId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/support-tickets/${bookingId}`;
    const body = {
      userId: parseInt(userId, 10),
      issue: issueText
    };
    return this.http.post<any>(url, body, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        const errorText = err?.error || 'Unknown error';
        console.error('Support ticket submission failed:', errorText);
        return throwError(() => new Error(`Failed to submit support ticket: ${errorText}`));
      })
    );
  }

  getMyTickets(userId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/my-tickets/${userId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        const errorText = err?.error || 'Unknown error';
        console.error('Error fetching support tickets:', errorText);
        return throwError(() => new Error(`Failed to fetch support tickets: ${errorText}`));
      })
    );
  }

  getTicketDetails(ticketId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/both/support-tickets/${ticketId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching ticket details:', err);
        return throwError(() => new Error('Failed to fetch ticket details'));
      })
    );
  }

  updateTicketByAgent(ticketId: string, status: string, agentResponse: string, resolutionNotes?: string): Observable<any> {
    const url = `${this.API_BASE_URL}/agent/support-tickets/${ticketId}?status=${status}&agentResponse=${encodeURIComponent(agentResponse)}`;
    const body: any = {};
    if (resolutionNotes) {
      body.resolutionNotes = resolutionNotes;
    }
    return this.http.put<any>(url, body, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        const errorText = err?.error || 'Unknown error';
        console.error('Error updating support ticket:', errorText);
        return throwError(() => new Error(`Failed to update support ticket: ${errorText}`));
      })
    );
  }
}
