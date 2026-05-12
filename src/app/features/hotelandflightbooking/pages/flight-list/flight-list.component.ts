import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelApiService } from '../../api/hotel-api.service';
import { CommonModule } from '@angular/common';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-flight-list',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, MatIconModule, FormsModule],
  templateUrl: './flight-list.component.html',
  styleUrls: ['./flight-list.component.css'],
})
export class FlightListComponent implements OnInit {
  flights: any[] = [];
  filteredFlights: any[] = [];
  flightRatings: { [key: string]: number } = {};
  loading = true;
  error: string | null = null;
  sortBy = '';

  constructor(private route: ActivatedRoute, private router: Router, private api: HotelApiService) {}

  ngOnInit(): void {
    const origin = this.route.snapshot.queryParamMap.get('origin') || '';
    const destination = this.route.snapshot.queryParamMap.get('destination') || '';
    const departureDate = this.route.snapshot.queryParamMap.get('departureDate') || '';

    this.api.searchFlights(origin, destination, departureDate).subscribe({
      next: async (res) => {
        this.flights = res;
        this.filteredFlights = res;

        // Ratings
        const ratingsMap: { [key: string]: number } = {};
        await Promise.all(
          res.map(async (flight: any) => {
            const rating$ = this.api.getAverageFlightRating(flight.flightId).toPromise();
            const rating = await rating$;
            ratingsMap[flight.flightId] = rating ?? 0;

          })
        );

        this.flightRatings = ratingsMap;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to fetch flights. Please try again later.';
        this.loading = false;
      }
    });
  }

  onSortChange(value: string): void {
    this.sortBy = value;
    const sorted = [...this.flights];
    if (value === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    this.filteredFlights = sorted;
  }

  handleViewDetails(flightId: string): void {
    this.router.navigate([`/flights/${flightId}`]);
  }

  renderStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? '#ffc107' : '#e4e5e9');
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }

  formatTime(date: string): string {
    return new Date(date).toLocaleTimeString();
  }
}
