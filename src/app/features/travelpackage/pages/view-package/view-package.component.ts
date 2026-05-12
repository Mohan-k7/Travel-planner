import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageApiService } from '../../api/package-api.service';
import { HotelApiService } from '../../../hotelandflightbooking/api/hotel-api.service';
import { ReviewApiService } from '../../../reviews/api/review-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { SubmitReviewsComponent } from '../../../../components/submit-reviews/submit-reviews.component';

@Component({
  selector: 'app-view-package',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbCarouselModule, MainHeaderComponent, FooterComponent, SubmitReviewsComponent],
  templateUrl: './view-package.component.html',
  styleUrls: ['./view-package.component.css']
})
export class ViewPackageComponent implements OnInit {
  packageId: string = '';
  activeTab: string = 'hotel';

  loading: boolean = true;
  error: string | null = null;
  isProcessing: boolean = false;
  checkoutError: string | null = null;

  hotel: any = null;
  hotelImages: any[] = [];
  room: any = null;
  roomImages: any[] = [];
  departureFlight: any = null;
  returnFlight: any = null;
  packageDetails: any = null;

  existingReview: any = null;
  packageReviews: any[] = [];
  reviewsLoading: boolean = true;
  averageRating: number = 0;

  public userId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private packageApi: PackageApiService,
    private hotelApi: HotelApiService,
    private reviewApi: ReviewApiService
  ) {}

  ngOnInit(): void {
    this.packageId = this.route.snapshot.paramMap.get('packageId') || '';
    this.userId = localStorage.getItem('userId') || '';
    this.loadPackageDetails();
  }

  async loadPackageDetails(): Promise<void> {
    try {
      const packageData = await this.packageApi.getPackageDetails(this.packageId).toPromise();
      this.packageDetails = packageData;

      this.hotel = await this.hotelApi.getHotelById(packageData.hotelId).toPromise();
      this.hotelImages = await this.hotelApi.getHotelImages(packageData.hotelId).toPromise();

      this.room = await this.hotelApi.getRoomById(packageData.roomId).toPromise();
      this.roomImages = await this.hotelApi.getRoomImages(packageData.roomId).toPromise();

      if (packageData.departureFlightId) {
        this.departureFlight = await this.packageApi.viewFlight(packageData.departureFlightId).toPromise();
        console.log("HI");
      }

      if (packageData.returnFlightId) {
        this.returnFlight = await this.packageApi.viewFlight(packageData.returnFlightId).toPromise();
      }

      // Only fetch user-specific data if logged in
      const userId = localStorage.getItem('userId');
      if (userId) {
        try {
          this.existingReview = await this.reviewApi.alreadyReviewedPackage(userId, this.packageId).toPromise();
        } catch (err) {
          // handle error if needed
        }
      } else {
        this.existingReview = null;
      }

      try {
        this.packageReviews = await this.reviewApi.getReviewsByPackage(this.packageId).toPromise();
      } catch (err) {}

      try {
        this.averageRating = (await this.hotelApi.getAveragePackageRating(this.packageId).toPromise()) ?? 0;
      } catch (err) {}

      this.reviewsLoading = false;
      this.loading = false;
    } catch (err) {
      this.error = 'Failed to load package details. Please try again later.';
      this.loading = false;
      this.reviewsLoading = false;
    }
  }

  async handleBookNow(): Promise<void> {
    this.isProcessing = true;
    this.checkoutError = null;
    const userId = localStorage.getItem('userId') || '';
    if (!userId) {
      this.checkoutError = 'You must be logged in to book this package.';
      this.isProcessing = false;
      this.router.navigate(['/login']);
      return;
    }
    try {
      const paymentResponse = await this.packageApi.checkout(userId, this.packageId).toPromise();
      this.router.navigate(['/payment/select'], { state: { paymentResponse } });
    } catch (err: any) {
      this.checkoutError = err?.message || 'Failed to process checkout.';
    } finally {
      this.isProcessing = false;
    }
  }

  async handleReviewSubmitted(): Promise<void> {
    const userId = localStorage.getItem('userId') || '';
    if (!userId) {
      this.checkoutError = 'You must be logged in to submit a review.';
      this.router.navigate(['/login']);
      return;
    }
    try {
      const [reviewData, reviews] = await Promise.all([
        this.reviewApi.alreadyReviewedPackage(userId, this.packageId).toPromise(),
        this.reviewApi.getReviewsByPackage(this.packageId).toPromise()
      ]);
      this.existingReview = reviewData;
      this.packageReviews = reviews;
    } catch (err) {}
  }
  
  setActiveTab(tab: string): void {
  this.activeTab = tab;
}
  generateStars(rating: number): string[] {
    return Array(5)
      .fill('')
      .map((_, i) => i < rating ? '#ffc107' : '#e4e5e9');
  }
}
