
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentApiService } from '../../api/payment-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-net-banking-payment-form',
  standalone:true,
  imports:[MainHeaderComponent,FooterComponent, CommonModule, FormsModule],
  templateUrl: './net-banking-payment-form.component.html',
  styleUrls: ['./net-banking-payment-form.component.css']
})
export class NetBankingPaymentFormComponent {
  paymentResponse: any;
  bankDetails = {
    bankName: '',
    accountNumber: '',
    ifscCode: ''
  };
  validationError = '';
  localLoading = false;

  constructor(
    private router: Router,
    private paymentApi: PaymentApiService
  ) {
    const nav = this.router.getCurrentNavigation();
    this.paymentResponse = nav?.extras.state?.['paymentResponse'];
    if (!this.paymentResponse) {
      this.router.navigate(['/payment/select'], { replaceUrl: true });
    }
  }

  handleSubmit() {
    this.validationError = '';
    if (!this.paymentResponse) return;

    const { bankName, accountNumber, ifscCode } = this.bankDetails;

    if (!bankName || !accountNumber || !ifscCode) {
      this.validationError = 'All bank details are required.';
      return;
    }
    if (!/^\d+$/.test(accountNumber)) {
      this.validationError = 'Account number must contain only digits.';
      return;
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode)) {
      this.validationError = 'Invalid IFSC code format.';
      return;
    }

    this.localLoading = true;

    this.paymentApi.finalizeNetBankingPayment(
      this.paymentResponse.paymentId,
      this.bankDetails
    ).subscribe({
      next: () => {
        this.router.navigate(['/payment/success'], {
          state: { paymentResponse: this.paymentResponse }
        });
      },
      error: () => {
        this.validationError = 'Payment failed. Please try again.';
      },
      complete: () => {
        this.localLoading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/payment/select'], {
      state: { paymentResponse: this.paymentResponse }
    });
  }
}