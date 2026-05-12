import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'  
})
export class PaymentApiService {
  private API_BASE_URL = 'http://localhost:8087/api/v1/payments';
  private API_BASE_URL1 = 'http://localhost:8087/api/v1/invoices';

  constructor(private http: HttpClient) {}

  getMyPayments(userId: string) {
    const headers = this.getAuthHeaders();
    return this.http.get<any[]>(`${this.API_BASE_URL}/user/mypayments/${userId}`, { headers });
    
  }

  generateInvoice(paymentId: string) {
    const headers = this.getAuthHeaders();
    return this.http.post<any>(`${this.API_BASE_URL1}/user/generate?paymentId=${paymentId}`, {}, { headers });
  }

  async downloadInvoice(invoiceNumber: string) {
    const headers = this.getAuthHeaders();
    const response = await fetch(`${this.API_BASE_URL1}/user/${invoiceNumber}/download`, {  
      method: 'GET',
      headers: {
        'Authorization': headers.get('Authorization') || '',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to download invoice');
    }

    const blob = await response.blob(); 
    const url = window.URL.createObjectURL(blob); 
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${invoiceNumber}.pdf`; 
    document.body.appendChild(a); 
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  finalizeCardPayment(paymentId: string, cardDetails: any) {
    const headers = this.getAuthHeaders();
    return this.http.put<any>(
      `${this.API_BASE_URL}/user/${paymentId}/finalize/card`,
      cardDetails,
      { headers }
    );
  }

  finalizeUpiPayment(paymentId: string, upiDetails: any) {
    const headers = this.getAuthHeaders();
    return this.http.put<any>(
      `${this.API_BASE_URL}/user/${paymentId}/finalize/upi`,
      upiDetails,
      { headers }
    );
  }

  finalizeNetBankingPayment(paymentId: string, bankingDetails: any) {
    const headers = this.getAuthHeaders();
    return this.http.put<any>(
      `${this.API_BASE_URL}/user/${paymentId}/finalize/netbanking`,
      bankingDetails,
      { headers }
    );
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    
    if (token) {      
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }
}