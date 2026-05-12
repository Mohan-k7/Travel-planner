import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgModel } from '@angular/forms'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReviewApiService } from '../../features/reviews/api/review-api.service'; // Adjust path if needed

@Component({
  selector: 'app-submit-reviews',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './submit-reviews.component.html',
  styleUrl: './submit-reviews.component.css'
})
export class SubmitReviewsComponent {
  @Input() hotelId!: string;
  @Input() isPackageReview: boolean = false;
  @Input() isFlightReview: boolean = false;
  @Output() reviewSubmitted = new EventEmitter<void>();

  rating = 0;
  hover = 0;
  comment = '';
  loading = false;
  error = '';
  success = false;
  stars = [1, 2, 3, 4, 5];

  constructor(
    private reviewApi: ReviewApiService
  ) {}

  setRating(value: number) {
    this.rating = value;
  }

  setHover(value: number) {
    this.hover = value;
  }

  async handleSubmit() {
    if (this.rating === 0 || !this.comment) return;
    this.loading = true;
    this.error = '';
    this.success = false;

    try {
      const userId = localStorage.getItem('userId');
      const reviewData: any = {
        userId: parseInt(userId || '0', 10),
        rating: this.rating,
        comment: this.comment,
        reviewDate: new Date().toISOString()
      };

      if (this.isPackageReview) {
        reviewData.packageId = this.hotelId;
      } else if (this.isFlightReview) {
        reviewData.flightId = this.hotelId;
      } else {
        reviewData.hotelId = this.hotelId;
      }

      await this.reviewApi.submitReview(reviewData).toPromise();
      this.success = true;
      this.rating = 0;
      this.comment = '';
      this.reviewSubmitted.emit();
    } catch (err: any) {
      this.error = err?.message || 'Failed to submit review. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}