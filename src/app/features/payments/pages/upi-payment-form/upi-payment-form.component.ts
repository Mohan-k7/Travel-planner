import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { PaymentApiService } from '../../api/payment-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-upi-payment-form',
  imports:[MainHeaderComponent,FooterComponent,CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './upi-payment-form.component.html',
  styleUrls: ['./upi-payment-form.component.css']
})
export class UpiPaymentFormComponent implements OnInit {
  form: FormGroup;
  paymentResponse: any;
  validationError = '';
  localLoading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private paymentApi: PaymentApiService
  ) {
    const nav = this.router.getCurrentNavigation();
    this.paymentResponse = nav?.extras?.state?.['paymentResponse'];
    this.form = this.fb.group({
      upiId: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9.-]+@[a-zA-Z0-9.-]+$/)]]
    });
  }

  ngOnInit(): void {
    if (!this.paymentResponse) {
      this.router.navigate(['/payment/select'], { replaceUrl: true });
    }
  }

  handleSubmit(): void {
    this.validationError = '';
    if (this.form.invalid || !this.paymentResponse) return;

    this.localLoading = true;
    const { upiId } = this.form.value;

    this.paymentApi.finalizeUpiPayment(
      this.paymentResponse.paymentId,
      { upiId }
    ).subscribe({
      next: () => {
        const navigationExtras: NavigationExtras = {
          state: { paymentResponse: this.paymentResponse }
        };
        this.router.navigate(['/payment/success'], navigationExtras);
      },
      error: () => {
        this.validationError = 'Payment failed. Please try again.';
      },
      complete: () => {
        this.localLoading = false;
      }
    });
  }

  goBack(): void {
    const navigationExtras: NavigationExtras = {
      state: { paymentResponse: this.paymentResponse }
    };
    this.router.navigate(['/payment/select'], navigationExtras);
  }
}
