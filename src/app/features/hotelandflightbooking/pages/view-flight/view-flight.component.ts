import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelApiService } from '../../api/hotel-api.service';
import { PackageApiService } from '../../../travelpackage/api/package-api.service';
import { ReviewApiService } from '../../../reviews/api/review-api.service';
import { firstValueFrom } from 'rxjs';
import { SubmitReviewsComponent } from '../../../../components/submit-reviews/submit-reviews.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
@Component({
  selector: 'app-view-flight',
  standalone: true,
  imports: [SubmitReviewsComponent, CommonModule, FormsModule, NgbCarouselModule, MainHeaderComponent, FooterComponent],
  templateUrl: './view-flight.component.html'
})
export class ViewFlightComponent implements OnInit {
  flightId!: string;
  flight: any = null;
  averageRating: number = 0;
  loading = true;
  error: string | null = null;
  isProcessing = false;
  checkoutError: string | null = null;

  existingReview: any = null;
  flightReviews: any[] = [];
  reviewsLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelApi: HotelApiService,
    private packageApi: PackageApiService,
    private reviewApi: ReviewApiService
  ) {}

  ngOnInit(): void {
    this.flightId = this.route.snapshot.paramMap.get('flightId') || '';
    if (!this.flightId) return;

    Promise.all([
      firstValueFrom(this.packageApi.viewFlight(this.flightId)),
      firstValueFrom(this.hotelApi.getAverageFlightRating(this.flightId))
    ]).then(([flightData, rating]) => {
      this.flight = flightData;
      this.averageRating = rating;
      
      const userIdStr = localStorage.getItem('userId');
      if (userIdStr) {
          const userId = Number(userIdStr);
          this.reviewApi.alreadyReviewedFlight(userId.toString(), this.flightId)
            .toPromise()
            .then((data: any) => {
              this.existingReview = data;
            })
            .catch(err => {
              console.error('Review check failed:', err);
            });
        }

      firstValueFrom(this.reviewApi.getReviewsByFlight(this.flightId))
          .then((reviews: any[]) => {
            this.flightReviews = reviews;
            this.reviewsLoading = false;
          })
          .catch(err => {
            console.error('Failed to load reviews:', err);
            this.reviewsLoading = false;
          });

      this.loading = false;
    }).catch(() => {
      this.error = 'Failed to fetch flight details. Please try again.';
      this.loading = false;
      this.reviewsLoading = false;
    });
  }

  async handleBookNow(): Promise<void> {
    this.isProcessing = true;
    this.checkoutError = null;

    try {
      const userId = localStorage.getItem('userId');
      if (!userId) throw new Error('Please login to book a flight');

      // const paymentResponse = await this.hotelApi.checkoutFlight(userId, this.flightId);
      // this.router.navigate(['/payment/select'], { state: { paymentResponse } });
      const paymentResponse = await firstValueFrom(this.hotelApi.checkoutFlight(userId, this.flightId));
      this.router.navigate(['/payment/select'], { state: { paymentResponse } });
    } catch (error: any) {
      this.checkoutError = error.message || 'Failed to process checkout. Please try again.';
      console.error('Checkout error:', error);
    } finally {
      this.isProcessing = false;
    }
  }

        async handleReviewSubmitted(): Promise<void> {
          try {
            const userIdStr = localStorage.getItem('userId');
            if (!userIdStr) throw new Error('User not logged in');
            const userId = Number(userIdStr);

            const [reviewData, reviews] = await Promise.all([
              firstValueFrom(this.reviewApi.alreadyReviewedFlight(userId.toString(), this.flightId)),
              firstValueFrom(this.reviewApi.getReviewsByFlight(this.flightId))
            ]);

            this.existingReview = reviewData;
            this.flightReviews = reviews;
          } catch (err) {
            console.error('Error updating review status:', err);
          }
        }

  renderStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? 'filled' : 'empty');
  }
}
