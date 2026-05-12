import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelApiService } from '../../api/hotel-api.service';
import { ReviewApiService } from '../../../reviews/api/review-api.service';
import { firstValueFrom } from 'rxjs';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
  import { SubmitReviewsComponent } from '../../../../components/submit-reviews/submit-reviews.component';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-view-hotel',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, FormsModule, SubmitReviewsComponent, NgbCarouselModule],
  templateUrl: './view-hotel.component.html'
})
export class ViewHotelComponent implements OnInit {
  hotelId!: string;
  hotel: any = null;
  hotelImages: any[] = [];
  rooms: any[] = [];
  averageRating: number = 0;
  existingReview: any = null;
  hotelReviews: any[] = [];

  loading = true;
  error: string | null = null;
  reviewsLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelApi: HotelApiService,
    private reviewApi: ReviewApiService
  ) {}

  ngOnInit(): void {
    this.hotelId = this.route.snapshot.paramMap.get('hotelId') || '';
    if (!this.hotelId) {
      this.error = 'Invalid hotel ID.';
      this.loading = false;
      return;
    }

    sessionStorage.setItem('currentHotelId', this.hotelId);

    this.loadHotelDetails();
  }

  private async loadHotelDetails(): Promise<void> {
    try {
      const [hotelData, images, roomsData, rating] = await Promise.all([
        firstValueFrom(this.hotelApi.getHotelById(this.hotelId)),
        firstValueFrom(this.hotelApi.getHotelImages(this.hotelId)),
        firstValueFrom(this.hotelApi.viewRooms(this.hotelId)),
        firstValueFrom(this.hotelApi.getAverageHotelRating(this.hotelId))
      ]);

      this.hotel = hotelData;
      this.hotelImages = images;
      this.rooms = roomsData;
      this.averageRating = rating ?? 0;

      const userIdStr = localStorage.getItem('userId');
          if (userIdStr) {
            const userId = userIdStr; // keep it as string if that's what your API expects

            try {
              const reviewData = await firstValueFrom(
                this.reviewApi.alreadyReviewed(userId, this.hotelId)
              );
              this.existingReview = reviewData;
            } catch (err) {
              console.error('Error fetching existing review:', err);
            }
          }


      try {
        const reviews = await firstValueFrom(this.reviewApi.getReviewsByHotel(this.hotelId));
        this.hotelReviews = reviews;
      } catch (err) {
        console.error('Error fetching hotel reviews:', err);
      }

      this.reviewsLoading = false;
      this.loading = false;
    } catch (err) {
      console.log("VIEW-HOTEL-COMP", err);
      this.error = 'Failed to fetch hotel details. Please try again.';
      this.loading = false;
      this.reviewsLoading = false;
    }
  }

  handleViewRoom(roomId: number): void {
    this.router.navigate(['/rooms', roomId]);
  }

      async handleReviewSubmitted(): Promise<void> {
        try {
          const userIdStr = localStorage.getItem('userId');
          if (!userIdStr) throw new Error('User not logged in');

          const [reviewData, reviews] = await Promise.all([
            firstValueFrom(this.reviewApi.alreadyReviewed(userIdStr, this.hotelId)),
            firstValueFrom(this.reviewApi.getReviewsByHotel(this.hotelId))
          ]);

          this.existingReview = reviewData;
          this.hotelReviews = reviews;
        } catch (err) {
          console.error('Error updating review status:', err);
        }
      }


  renderStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? 'filled' : 'empty');
  }
}
