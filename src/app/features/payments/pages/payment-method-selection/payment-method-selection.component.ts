import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PaymentApiService } from '../../api/payment-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-payment-method-selection',
  standalone:true,
  imports:[MainHeaderComponent,FooterComponent,CommonModule],
  templateUrl: './payment-method-selection.component.html',
  styleUrls: ['./payment-method-selection.component.css']
})
export class PaymentMethodSelectionComponent implements OnInit {
  isLoadingGlobal = false;
  error: string | null = null;
  currentPaymentResponse: any;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const navState = window.history.state; 
    this.currentPaymentResponse = navState?.paymentResponse;

    if (!this.currentPaymentResponse) {
      this.error = 'Payment context missing. Redirecting to home.';
      this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  handleSelectMethod(methodRoute: string): void {
    this.router.navigate([methodRoute], {
      state: { paymentResponse: this.currentPaymentResponse }
    });
  }
}
