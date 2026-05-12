import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SupportApiService } from '../../api/support-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
@Component({
  selector: 'app-support-ticket-detail-page',
  standalone: true,
  imports: [MainHeaderComponent, FooterComponent],
  templateUrl: './support-ticket-detail-page.component.html',
  styleUrls: ['./support-ticket-detail-page.component.css']
})
export class SupportTicketDetailPageComponent implements OnInit {
  ticketId: string = '';
  ticket: any = null;
  loading: boolean = true;
  errorMsg: string = '';

  constructor(
    private route: ActivatedRoute,
    private supportApi: SupportApiService
  ) {}

  ngOnInit(): void {
    this.ticketId = this.route.snapshot.paramMap.get('ticketId') || '';
    this.fetchTicketDetails();
  }

  fetchTicketDetails(): void {
    this.supportApi.getTicketDetails(this.ticketId).subscribe({
      next: (data) => {
        this.ticket = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Unable to fetch ticket details';
        this.loading = false;
      }
    });
  }
}
