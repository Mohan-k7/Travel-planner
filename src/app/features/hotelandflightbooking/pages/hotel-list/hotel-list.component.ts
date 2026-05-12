import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { MatIconModule } from '@angular/material/icon';
import { FilterComponent } from '../../../../components/filter-component/filter-component.component';
import { firstValueFrom } from 'rxjs';
import { HotelApiService } from '../../api/hotel-api.service';

interface Hotel {
  hotelId: number;
  type: string;
  lowerCost: number;
  // Add other properties as needed
}

@Component({
  selector: 'app-hotel-list',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, MatIconModule, FilterComponent],
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css']
})
export class HotelListComponent implements OnInit {
  hotels: any[] = [];
  filteredHotels: any[] = [];
  hotelImages: { [key: number]: any } = {};
  hotelRatings: { [key: number]: number } = {};
  hotelTypes: Set<string> = new Set();

  loading = true;
  error: string | null = null;
  sortBy = '';
  selectedType = '';
  searchLocation = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelApi: HotelApiService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.searchLocation = this.route.snapshot.queryParamMap.get('location') || '';
    if (this.searchLocation) this.fetchHotelsAndImages();
  }

  async fetchHotelsAndImages(): Promise<void> {
    try {
      const hotelData = await firstValueFrom(this.hotelApi.searchHotels(this.searchLocation)) || [];
      console.log("HOTEL-DATA", hotelData);
      this.hotels = [...hotelData];
      this.filteredHotels = [...hotelData];
      this.hotelTypes = new Set(hotelData.map((h: Hotel) => h.type));

      interface HotelImageResult {
        hotelId: number;
        images: HotelImage[];
      }

      interface HotelImage {
        contentType: string;
        imageData: string;
        // Add other properties if needed
      }

      const imagePromises: Promise<HotelImageResult>[] = hotelData.map((h: Hotel) =>
        firstValueFrom(this.hotelApi.getHotelImages(h.hotelId.toString()))
          .then((images: HotelImage[]) => ({ hotelId: h.hotelId, images }))
          .catch(() => ({ hotelId: h.hotelId, images: [] }))
      );

      interface HotelRatingResult {
        hotelId: number;
        rating: number;
      }

      const ratingPromises: Promise<HotelRatingResult>[] = hotelData.map((h: Hotel) =>
        firstValueFrom(this.hotelApi.getAverageHotelRating(h.hotelId.toString()))
          .then((rating: number) => ({ hotelId: h.hotelId, rating }))
          .catch(() => ({ hotelId: h.hotelId, rating: 0 }))
      );

      const [imagesResults, ratingsResults] = await Promise.all([
        Promise.all(imagePromises),
        Promise.all(ratingPromises)
      ]);

      imagesResults.forEach(res => {
        this.hotelImages[res.hotelId] = res.images?.[0] || null;
      });

      ratingsResults.forEach(res => {
        const rating = typeof res.rating === 'number' ? res.rating : 0;
        this.hotelRatings[res.hotelId] = rating;
      });

      this.loading = false;
    } catch (err) {
      this.error = 'Failed to fetch hotels. Please try again.';
      this.loading = false;
    }
  }

  applyFilters(): void {
    let result = [...this.hotels];
    if (this.selectedType) result = result.filter(h => h.type === this.selectedType);

    if (this.sortBy === 'price-asc') {
      result.sort((a, b) => a.lowerCost - b.lowerCost);
    } else if (this.sortBy === 'price-desc') {
      result.sort((a, b) => b.lowerCost - a.lowerCost);
    }

    this.filteredHotels = result;
  }

  onSortChange(value: string): void {
    this.sortBy = value;
    this.applyFilters();
  }

  onTypeChange(value: string): void {
    this.selectedType = value;
    this.applyFilters();
  }

  viewHotelDetails(hotelId: number): void {
    this.router.navigate(['/hotels', hotelId]);
  }

  renderStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? '#ffc107' : '#e4e5e9');
  }

  getImageUrl(image: any): any {
    if (!image) return null;
    const base64 = `data:${image.contentType};base64,${image.imageData}`;
    return this.sanitizer.bypassSecurityTrustUrl(base64);
  }
}