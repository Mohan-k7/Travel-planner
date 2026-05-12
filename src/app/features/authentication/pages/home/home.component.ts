import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms'
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, FormsModule, ReactiveFormsModule,RouterModule]
})
export class HomeComponent {
  key: string = 'hotel';

  // Hotel tab
  location = '';
  checkIn = '';
  checkOut = '';
  guests = 1;

  // Flight tab
  flightOrigin = '';
  flightDestination = '';
  flightDepartureDate = '';
  passengers = 1;

  // Package tab
  packageOrigin = '';
  packageDestination = '';
  packageDepartureDate = '';
  packageTravelers = 1;

  constructor(private router: Router) {}
  today(): string {
  const today = new Date();
  return today.toISOString().split('T')[0]; // Format: 'YYYY-MM-DD'
}
  getHeadingText(): string {
    switch (this.key) {
      case 'flight': return 'Find Your Perfect Flight';
      case 'package': return 'Find Your Perfect Vacation';
      default: return 'Find Your Perfect Stay';
    }
  }

  handleHotelSearch(): void {
    this.router.navigate(['/hotels'], { queryParams: { location: this.location } });
  }

  handleFlightSearch(): void {
    this.router.navigate(['/flights'], {
      queryParams: {
        origin: this.flightOrigin,
        destination: this.flightDestination,
        departureDate: this.flightDepartureDate,
        passengers: this.passengers
      }
    });
  }

  handlePackageSearch(): void {
    this.router.navigate(['/packages'], {
      queryParams: {
        origin: this.packageOrigin,
        destination: this.packageDestination,
        departureDate: this.packageDepartureDate
      }
    });
  }
}
