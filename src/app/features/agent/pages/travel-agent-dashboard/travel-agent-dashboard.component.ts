import { Component, OnInit } from '@angular/core';
import { PackageAgentApiService } from '../../api/package-agent-api.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { AgentHeaderComponent } from '../../../../components/agent-header/agent-header.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-travel-agent-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MainHeaderComponent,
    FooterComponent,
    AgentHeaderComponent,
    RouterModule
  ],
  templateUrl: './travel-agent-dashboard.component.html',
  styleUrls: ['./travel-agent-dashboard.component.css'] // Optional for scoped styles
})
export class TravelAgentDashboardComponent implements OnInit {
  packages: any[] = [];
  bookings: any[] = [];
  supportTickets: any[] = [];
  loading = false;
  error: string | null = null;
  selectedPackageId: number | null = null;
  showAddForm = false;
  activeTab: 'packages' | 'tickets' = 'packages';

  packageForm: any = {
    origin: '',
    destination: '',
    numberOfDays: '',
    departureDate: '',
    price: '',
    hotelName: '',
    roomName: '',
    departureFlightId: '',
    returnFlightId: '',
    itineraryNotes: []
  };

  formError: string | null = null;
  showItineraryInput = false;
  newItineraryNote = '';
  itineraryError = '';

  constructor(private packageAgentApi: PackageAgentApiService, private router: Router) {}
  today(): string {
  const today = new Date();
  return today.toISOString().split('T')[0]; // Format: 'YYYY-MM-DD'
}
  ngOnInit() {
    this.fetchPackages();
    this.fetchSupportTickets();
  }

  fetchPackages() {
    this.loading = true;
    const agentId = localStorage.getItem('userId');
    if (!agentId) {
      this.error = 'Agent ID not found';
      this.loading = false;
      return;
    }
    this.packageAgentApi.getPackageIds(agentId).subscribe({
      next: (ids: any[]) => {
        if (!ids || ids.length === 0) {
          this.packages = [];
          this.loading = false;
          return;
        }
        const requests = ids.map((id: any) => this.packageAgentApi.viewPackage(id));
        Promise.all(requests.map(r => r.toPromise())).then(details => {
          this.packages = details;
          this.loading = false;
        }).catch(err => {
          this.error = 'Failed to fetch package details';
          this.loading = false;
        });
      },
      error: err => {
        this.error = 'Failed to fetch packages';
        console.error(err);
        this.loading = false;
      }
    });
  }

  fetchSupportTickets() {
    const agentId = localStorage.getItem('userId');
    if (!agentId) {
      this.error = 'Agent ID not found';
      return;
    }
    this.packageAgentApi.getAgentSupportTickets(agentId).subscribe({
      next: tickets => this.supportTickets = tickets,
      error: err => {
        this.error = 'Failed to fetch support tickets';
        console.error(err);
      }
    });
  }

  handleViewBookings(packageId: number) {
      this.error = null;
      this.packageAgentApi.viewPackageBookings(String(packageId)).subscribe({
        next: res => {
          this.bookings = res;
          this.selectedPackageId = packageId;
          this.error = null; // Clear error on success
        },
        error: err => {
          this.bookings = [];
          this.selectedPackageId = packageId;
          this.error = 'Failed to fetch bookings';
          console.error(err);
        }
      });
  }

  handleDepartureDateChange(dateStr: string) {
    this.packageForm.departureDate = dateStr;
    this.packageForm.itineraryNotes = [];
    this.itineraryError = '';
    this.showItineraryInput = false;
  }

  handleNumberOfDaysChange(days: number) {
    this.packageForm.numberOfDays = days;
    this.packageForm.itineraryNotes = this.packageForm.itineraryNotes.slice(0, days);
    this.itineraryError = '';
    this.showItineraryInput = days > 0;
  }

  validateDatesAndDays(): boolean {
    if (!this.packageForm.departureDate) {
      this.itineraryError = 'Please enter departure date first';
      return false;
    }
    if (!this.packageForm.numberOfDays || this.packageForm.numberOfDays < 1) {
      this.itineraryError = 'Please enter a valid number of days first';
      return false;
    }
    this.itineraryError = '';
    return true;
  }

  handleAddItineraryNote() {
    if (!this.validateDatesAndDays()) return;

    const notes = this.packageForm.itineraryNotes;
    if (notes.length >= this.packageForm.numberOfDays) {
      this.itineraryError = `Cannot add more than ${this.packageForm.numberOfDays} itinerary notes`;
      return;
    }

    if (this.newItineraryNote.trim()) {
      const dayNumber = notes.length + 1;
      const date = new Date(this.packageForm.departureDate);
      date.setDate(date.getDate() + dayNumber - 1);
      const formattedDate = date.toISOString().split('T')[0];
      const note = `Day ${dayNumber} (${formattedDate}): ${this.newItineraryNote.trim()}`;
      this.packageForm.itineraryNotes.push(note);
      this.newItineraryNote = '';

      if (this.packageForm.itineraryNotes.length >= this.packageForm.numberOfDays) {
        this.showItineraryInput = false;
      }
    }
  }

  handleRemoveItineraryNote(index: number) {
    this.packageForm.itineraryNotes.splice(index, 1);
  }

  handleSubmitPackage() {
    this.loading = true;
    this.formError = null;

    const data = {
      ...this.packageForm,
      numberOfDays: parseInt(this.packageForm.numberOfDays),
      price: parseFloat(this.packageForm.price),
      departureFlightId: this.packageForm.departureFlightId ? parseInt(this.packageForm.departureFlightId) : null,
      returnFlightId: this.packageForm.returnFlightId ? parseInt(this.packageForm.returnFlightId) : null
    };

    this.packageAgentApi.addPackage(data).subscribe({
      next: () => {
        this.showAddForm = false;
        this.packageForm = {
          origin: '',
          destination: '',
          numberOfDays: '',
          departureDate: '',
          price: '',
          hotelName: '',
          roomName: '',
          departureFlightId: '',
          returnFlightId: '',
          itineraryNotes: []
        };
        this.fetchPackages();
      },
      error: err => {
        this.formError = err.error || err.message || 'Failed to add package';
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }

  handleResolveTicket(ticketId: number, status: string) {
    if (status === 'CLOSED') return;
    this.router.navigate([`/agent/resolve-ticket/${ticketId}`]);
  }
}
