console.log('ResolveTicketPageComponent loaded');
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportApiService } from '../../api/support-api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { switchMap } from 'rxjs/operators';
import { AuthContextService } from '../../../authentication/context/auth-context.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-resolve-ticket-page',
  standalone: true,
  imports: [MainHeaderComponent, FooterComponent, FormsModule, DatePipe, CommonModule, ReactiveFormsModule],
  templateUrl: './resolve-ticket-page.component.html',
  styleUrls: ['./resolve-ticket-page.component.css']
})
export class ResolveTicketPageComponent implements OnInit {
  ticketId: string | null = null;
  reviewDetails: any;
  resolveForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  status: string = 'IN_PROGRESS'; // Set default status
  agentResponse: string = '';
  submitting: boolean = false;
  ticket: any;
  error: string = '';
  loading: boolean = true;
  success: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private supportService: SupportApiService,
    private fb: FormBuilder,
    private authService: AuthContextService,
    private router: Router
  ) {
    this.resolveForm = this.fb.group({
      resolutionNotes: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loading = true;
    this.route.paramMap.subscribe(params => {
      this.ticketId = params.get('ticketId');
      console.log('API called for ticketId:', this.ticketId); // Debug ticketId
      if (this.ticketId) {
        this.supportService.getTicketDetails(this.ticketId).subscribe({
          next: (ticket) => {
            console.log('Ticket details:', ticket); // Debug API response
            this.ticket = ticket;
            this.loading = false;
          },
          error: (error) => {
            console.log('API error:', error); // Debug error response
            this.errorMessage = 'Failed to load ticket details.';
            this.loading = false;
          }
        });
      } else {
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
     console.log('onSubmit called');
    console.log('Form valid:', this.resolveForm.valid);
    console.log('Ticket ID:', this.ticketId);
    console.log('Form value:', this.resolveForm.value);
    this.success = false;
    if (this.resolveForm.valid && this.ticketId) {
      this.submitting = true;
      const resolutionNotes = this.resolveForm.value.resolutionNotes;
      console.log('Updating ticket:', this.ticketId, this.status, this.agentResponse, resolutionNotes); // Debug update request
      this.supportService.updateTicketByAgent(
        this.ticketId,
        this.status,
        this.agentResponse,
        resolutionNotes
      ).subscribe({
        next: (response) => {
          console.log('Update response:', response); // Debug update response
          this.successMessage = 'Ticket resolved successfully!';
          this.errorMessage = '';
          this.submitting = false;
          this.success = true;
          this.goBack();
        },
        error: (error) => {
          this.errorMessage = 'Failed to resolve ticket. Please try again.';
          this.successMessage = '';
          this.submitting = false;
          this.success = false;
        }
      });
    } else {
      console.log('Form not valid or ticketId missing');
      this.errorMessage = 'Please fill in all required fields.';
      this.successMessage = '';
      this.success = false;
    }
  }

  goBack(): void {
    // Get user role from localStorage for immediate navigation
    let dashboardPath = '/agent/hotel-dashboard';
    const userRole = localStorage.getItem('userRole');
    switch (userRole) {
      case 'HotelAgent':
        dashboardPath = '/agent/hotel-dashboard';
        break;
      case 'FlightAgent':
        dashboardPath = '/agent/flight-dashboard';
        break;
      case 'TravelAgent':
        dashboardPath = '/agent/travel-dashboard';
        break;
      default:
        dashboardPath = '/agent/hotel-dashboard';
    }
    this.router.navigate([dashboardPath]);
  }
}