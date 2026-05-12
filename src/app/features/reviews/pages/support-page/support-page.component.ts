import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportApiService } from '../../api/support-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [MainHeaderComponent, FooterComponent, CommonModule, FormsModule],
  templateUrl: './support-page.component.html',
  styleUrls: ['./support-page.component.css']
})
export class SupportPageComponent {
  bookingId: string = '';
  userId: string = '';
  issueText: string = '';
  successMsg: string = '';
  errorMsg: string = '';
  loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supportApi: SupportApiService
  ) {}

  ngOnInit(): void {
    this.bookingId = this.route.snapshot.paramMap.get('bookingId') || '';
    this.userId = localStorage.getItem('userId') || '';
  }

  handleSubmit(): void {
    this.loading = true;
    this.successMsg = '';
    this.errorMsg = '';

    this.supportApi.submitSupportTicket(this.bookingId, this.issueText, this.userId).subscribe({
      next: (response) => {
        console.log('Support ticket created:', response);
        this.successMsg = 'Your support ticket has been successfully created!';
        this.issueText = '';
        this.loading = false;
      },
      error: (err) => {
        console.error('Support ticket submission error:', err);
        this.errorMsg = 'Failed to submit support ticket. Please try again.';
        this.loading = false;
      }
    });
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
