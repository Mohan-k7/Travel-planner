import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PackageAgentApiService {
  private API_BASE_URL = 'http://localhost:8087/api/v1';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  getPackageIds(agentId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/auth/package_agent/getPackageIds/${agentId}`, { headers });
  }

  viewPackage(packageId: string): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.get<any>(`${this.API_BASE_URL}/package/user/viewpackage?packageId=${packageId}`, { headers });
  }

  viewPackageBookings(packageId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/hotel/package_agent/booking/byPackageId/${packageId}`, { headers });
  }

  addPackage(packageData: any): Observable<string> {
    const agentId = localStorage.getItem('userId') || ''; // Fallback in case it's not set
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.post(`${this.API_BASE_URL}/package/travel_agent/addpackage/${agentId}`, packageData, {
      headers,
      responseType: 'text'
    });
  }

  getAgentSupportTickets(agentId: string): Observable<any[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/support/agent/support-tickets/${agentId}`, { headers });
  }
}
