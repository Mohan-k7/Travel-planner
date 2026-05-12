import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentApiService } from '../../api/payment-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card-payment-form',
  standalone:true,
  imports:[MainHeaderComponent,FooterComponent, FormsModule,CommonModule],
  templateUrl: './card-payment-form.component.html',
  styleUrls: ['./card-payment-form.component.css']
})
export class CardPaymentFormComponent {
  paymentResponse: any;
  cardDetails = {
    cardNumber: '',
    cardHolderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: ''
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

    const { cardNumber, cardHolderName, expiryMonth, expiryYear, cvv } = this.cardDetails;

    if (!cardNumber || !cardHolderName || !expiryMonth || !expiryYear || !cvv) {
      this.validationError = 'All card details are required.';
      return;
    }
    if (!/^\d+$/.test(cardNumber) || cardNumber.length < 13 || cardNumber.length > 19) {
      this.validationError = 'Invalid card number (13-19 digits only).';
      return;
    }
    if (!/^(0[1-9]|1[0-2])$/.test(expiryMonth)) {
      this.validationError = 'Invalid expiry month (01-12).';
      return;
    }
    if (!/^\d{2}$/.test(expiryYear)) {
      this.validationError = 'Invalid expiry year (YY format).';
      return;
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      this.validationError = 'Invalid CVV (3 or 4 digits).';
      return;
    }

    this.localLoading = true;

    this.paymentApi.finalizeCardPayment(  
      this.paymentResponse.paymentId,
      this.cardDetails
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