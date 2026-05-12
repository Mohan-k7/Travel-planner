import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
@Component({
  selector: 'app-payment-success',
  standalone:true,
  imports:[MainHeaderComponent,FooterComponent],
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.css']
})
export class PaymentSuccessComponent implements OnInit {
  paymentResponse: any;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.paymentResponse = navigation?.extras?.state?.['paymentResponse'];
  }

  ngOnInit(): void {
    if (!this.paymentResponse) {
      this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
