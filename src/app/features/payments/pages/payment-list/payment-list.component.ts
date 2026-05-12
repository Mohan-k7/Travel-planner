import { Component, OnInit } from '@angular/core';
import { PaymentApiService } from '../../api/payment-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-payment-list',
  standalone:true,
  imports:[MainHeaderComponent,FooterComponent,CommonModule],
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.css']
})
export class PaymentListComponent implements OnInit {
  payments: any[] = [];
  loading = true;
  error: string | null = null;
  processingInvoice = false;
  selectedPayment: string | null = null;

  constructor(private paymentApi: PaymentApiService) {}

  ngOnInit() {
    this.fetchPayments();
  }

  fetchPayments() {
    const userId = localStorage.getItem('userId');
    this.paymentApi.getMyPayments(userId || '').subscribe({
      next: (payments) => {
        this.payments = payments || [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to fetch payments. Please try again.';
        this.loading = false;
      }
    });
  }

  formatDate(timestamp: string) {
    return new Date(timestamp).toLocaleString();
  }

  handleDownloadInvoice(paymentId: string) {
    this.processingInvoice = true;
    this.selectedPayment = paymentId;
    this.paymentApi.generateInvoice(paymentId).subscribe({
      next: (invoiceResponse) => {
        this.paymentApi.downloadInvoice(invoiceResponse.invoiceNumber);
      },
      error: () => {
        this.error = 'Failed to download invoice. Please try again.';
      },
      complete: () => {
        this.processingInvoice = false;
        this.selectedPayment = null;
      }
    });
  }
}