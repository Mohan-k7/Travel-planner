import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookingApiService } from '../../api/booking-api.service';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component'; 
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, NgbModule],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  activeTab: 'paid' | 'pending' = 'paid';
  paidBookings: any[] = [];
  pendingBookings: any[] = [];
  loading = true;
  error: string | null = null;
  userId: string = localStorage.getItem('userId') || '';

  constructor(private bookingApi: BookingApiService, private router: Router) {}

  ngOnInit(): void {
    this.fetchBookings();
  }

  fetchBookings(): void {
    this.loading = true;

    Promise.all([
      this.bookingApi.getPaidBookings(this.userId).toPromise(),
      this.bookingApi.getPendingBookings(this.userId).toPromise()
    ])
      .then(([paidData, pendingData]) => {
        this.paidBookings = paidData || [];
        this.pendingBookings = pendingData || [];
        this.loading = false;
      })
      .catch((error) => {
        if (error.message !== '404') {
          this.error = 'Failed to fetch bookings. Please try again.';
        } else {
          this.paidBookings = [];
          this.pendingBookings = [];
        }
        this.loading = false;
      });
  }

  handleRaiseSupport(bookingId: string): void {
    this.router.navigate([`/support/${bookingId}`]);
  }

  getBookingTitle(booking: any): string {
    if (booking.bookingType === 'HOTEL') return booking.hotel?.hotelName;
    if (booking.bookingType === 'FLIGHT') return `Flight Booking - ${booking.flight?.companyName}`;
    if (booking.bookingType === 'PACKAGE') return 'Package Booking';
    return '';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }
}
