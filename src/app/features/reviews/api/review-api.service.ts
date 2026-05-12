// filepath: c:\Users\Killi MohanKrishna\frontend-user\src\app\features\reviews\api\review-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ReviewApiService {
  private readonly API_BASE_URL = 'http://localhost:8087/api/v1/review';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') || '';
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  submitReview(reviewData: any): Observable<any> {
    const url = `${this.API_BASE_URL}/user/reviews`;
    return this.http.post<any>(url, reviewData, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error submitting review:', err);
        const message = err?.error?.message || 'Failed to submit review';
        return throwError(() => new Error(message));
      })
    );
  }

  alreadyReviewed(userId: string, hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/hreviews/exists/${userId}/${hotelId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error checking review status:', err);
        return throwError(() => new Error('Failed to check review status'));
      })
    );
  }

  getReviewsByHotel(hotelId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/reviews/hotel/${hotelId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching hotel reviews:', err);
        return throwError(() => new Error('Failed to fetch hotel reviews'));
      })
    );
  }

  alreadyReviewedPackage(userId: string, packageId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/previews/exists/${userId}/${packageId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error checking package review status:', err);
        return throwError(() => new Error('Failed to check package review status'));
      })
    );
  }

  getReviewsByPackage(packageId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/reviews/package/${packageId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching package reviews:', err);
        return throwError(() => new Error('Failed to fetch package reviews'));
      })
    );
  }

  alreadyReviewedFlight(userId: string, flightId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/user/freviews/exists/${userId}/${flightId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error checking flight review status:', err);
        return throwError(() => new Error('Failed to check flight review status'));
      })
    );
  }

  getReviewsByFlight(flightId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/reviews/flight/${flightId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        if (err.status === 404) {
          // Treat 404 as no reviews found
          return new Observable<any>(observer => {
            observer.next([]);
            observer.complete();
          });
        }
        console.error('Error fetching flight reviews:', err);
        return throwError(() => new Error('Failed to fetch flight reviews'));
      })
    );
  }

  getReviewById(reviewId: string): Observable<any> {
    const url = `${this.API_BASE_URL}/${reviewId}`;
    return this.http.get<any>(url, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error fetching review:', err);
        return throwError(() => new Error('Failed to fetch review'));
      })
    );
  }

  resolveReview(reviewId: string, resolutionData: any): Observable<any> {
    const url = `${this.API_BASE_URL}/${reviewId}/resolve`;
    return this.http.post<any>(url, resolutionData, { headers: this.getHeaders() }).pipe(
      catchError(err => {
        console.error('Error resolving review:', err);
        return throwError(() => new Error('Failed to resolve review'));
      })
    );
  }
}