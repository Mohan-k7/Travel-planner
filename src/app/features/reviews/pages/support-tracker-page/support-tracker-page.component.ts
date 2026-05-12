import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SupportApiService } from '../../api/support-api.service';
import { CommonModule } from '@angular/common';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'; 


@Component({
  selector: 'app-support-tracker-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgbModule, MainHeaderComponent, FooterComponent],
  templateUrl: './support-tracker-page.component.html',
  styleUrls: ['./support-tracker-page.component.css']
})
export class SupportTrackerPageComponent implements OnInit {
  tickets: any[] = [];
  loading: boolean = true;
  errorMsg: string = '';
  userId: string = '';

  constructor(
    private router: Router,
    private supportApi: SupportApiService
  ) {}

  ngOnInit(): void {
    this.userId = localStorage.getItem('userId') || '';
    this.fetchTickets();
  }

  fetchTickets(): void {
    this.supportApi.getMyTickets(this.userId).subscribe({
      next: (data) => {
        this.tickets = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Failed to load support tickets.';
        this.loading = false;
      }
    });
  }

  getBadgeColor(status: string): string {
    switch (status) {
      case 'OPEN': return 'warning';
      case 'RESOLVED': return 'success';
      case 'IN_PROGRESS': return 'info';
      default: return 'secondary';
    }
  }

  trackTicket(ticketId: string): void {
    this.router.navigate([`/support/details/${ticketId}`]);
  }
}
