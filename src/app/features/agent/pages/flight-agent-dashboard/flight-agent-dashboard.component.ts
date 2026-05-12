import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FlightAgentApiService } from '../../api/flight-agent-api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SupportTicketDetailPageComponent } from '../../../../features/reviews/pages/support-ticket-detail-page/support-ticket-detail-page.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AgentHeaderComponent } from '../../../../components/agent-header/agent-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';

interface Flight {
  flightId: string;
  companyName: string;
  origin: string;
  destination: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  // Add other properties as needed
}

interface Booking {
  bookingId: string;
  flightId: string;
  userId: string;
  bookingDate: string;
  totalAmount: number;
  status: string;
  // Add other properties as needed
}

interface SupportTicket {
  ticketId: string;
  createdDate: string;
  status: string;
  userId: string;
  bookingId: string;
  issue: string;
  // Add other properties as needed based on the API response
}

@Component({
  selector: 'app-flight-agent-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SupportTicketDetailPageComponent,
    AgentHeaderComponent,
    FooterComponent
  ],
  templateUrl: './flight-agent-dashboard.component.html',
  styleUrls: ['./flight-agent-dashboard.component.css']
})
export class FlightAgentDashboardComponent implements OnInit {
  flights: Flight[] = [];
  bookings: Booking[] = [];
  supportTickets: SupportTicket[] = [];
  selectedFlightId: string | null = null;
  loading: boolean = false;
  error: string | null = null;
  showAddForm: boolean = false;
  activeTab: string = 'flights';
  flightForm: FormGroup;

  constructor(
    private router: Router,
    private flightAgentService: FlightAgentApiService,
    private fb: FormBuilder
  ) {
    this.flightForm = this.fb.group({
      companyName: ['', Validators.required],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      departureDate: ['', Validators.required],
      departureTime: ['', Validators.required],
      arrivalTime: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.fetchFlights();
    this.fetchSupportTickets();
  }

  fetchFlights(): void {
    this.loading = true;
    this.flightAgentService.getFlightIds(localStorage.getItem('userId') || '')
      .subscribe({
        next: (flightIds: string[]) => {
          // Assuming you want to fetch flight details for each ID
          Promise.all(flightIds.map(id => {
            console.log('Fetching flight details for ID:', id); // Log the flight ID
            return this.flightAgentService.getFlightDetails(id).toPromise()
              .catch(err => {
                console.error('Failed to fetch flight details for ID:', id, err);
                return null; // Return null for failed requests
              });
          }))
            .then(flights => {
              this.flights = flights.filter(flight => flight !== null) as Flight[]; // Filter out failed requests
              this.loading = false;
            })
            .catch(err => {
              console.log("HI");
              console.error('Failed to fetch flight details:', err);
              this.error = 'Failed to fetch flight details';
              this.loading = false;
            });
        },
        error: (err) => {
          console.error('Failed to fetch flight IDs:', err);
          this.error = 'Failed to fetch flights';
          this.loading = false;
        }
      });
  }

  fetchSupportTickets(): void {
    this.flightAgentService.getAgentSupportTickets(localStorage.getItem('userId') || '')
      .subscribe({
        next: (tickets: SupportTicket[]) => {
          this.supportTickets = tickets;
        },
        error: (err) => {
          console.error('Failed to fetch support tickets:', err);
          this.error = 'Failed to fetch support tickets';
        }
      });
  }

  handleViewBookings(flightId: string): void {
    this.loading = true;
    console.log(flightId);
    this.flightAgentService.getFlightBookings(flightId)
      .subscribe({
        next: (bookings: Booking[]) => {
          this.bookings = bookings || [];
          this.selectedFlightId = flightId;
          this.loading = false;
        },
        error: (err) => {
          console.error('Failed to fetch flight bookings:', err);
          this.error = 'Failed to fetch flight bookings';
          this.loading = false;
        }
      });
  }

  handleFlightSubmit(): void {
    if (this.flightForm.valid) {
      this.loading = true;
      this.error = null;

      this.flightAgentService.addFlight(localStorage.getItem('userId') || '', this.flightForm.value)
        .subscribe({
          next: () => {
            this.flightForm.reset();
            this.showAddForm = false;
            this.fetchFlights();
            this.loading = false;
          },
          error: (err) => {
            this.error = err.message || 'Failed to add flight';
            this.loading = false;
          }
        });
    }
  }

  resolveTicket(ticketId: string): void {
    this.router.navigate([`/agent/resolve-ticket/${ticketId}`]);
  }
}