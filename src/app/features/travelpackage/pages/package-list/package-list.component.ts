import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageApiService } from '../../api/package-api.service';
import { HotelApiService } from '../../../hotelandflightbooking/api/hotel-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ReactiveFormsModule } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component'; 
import { FooterComponent } from '../../../../components/footer/footer.component';
@Component({
  selector: 'app-package-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MainHeaderComponent, FooterComponent],
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.css']
})
export class PackageListComponent implements OnInit {
  packages: any[] = [];
  filteredPackages: any[] = [];
  packageRatings: { [key: string]: number } = {};
  loading: boolean = true;
  error: string | null = null;
  sortBy: string = '';

  origin: string = '';
  destination: string = '';
  departureDate: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private packageApi: PackageApiService,
    private hotelApi: HotelApiService
  ) {}

  ngOnInit(): void {
    this.origin = this.route.snapshot.queryParamMap.get('origin') || '';
    this.destination = this.route.snapshot.queryParamMap.get('destination') || '';
    this.departureDate = this.route.snapshot.queryParamMap.get('departureDate') || '';
    this.fetchPackages();
  }

  fetchPackages(): void {
    this.packageApi.searchPackages(this.origin, this.destination, this.departureDate).subscribe({
      next: async (data) => {
        this.packages = data;
        this.filteredPackages = data;
        await this.fetchRatings();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to fetch packages. Please try again later.';
        this.loading = false;
      }
    });
  }

  async fetchRatings(): Promise<void> {
    const ratingsMap: { [key: string]: number } = {};
    const ratingPromises = this.packages.map(pkg =>
      this.hotelApi.getAveragePackageRating(pkg.packageId).toPromise().then(rating => {
        ratingsMap[pkg.packageId] = rating ?? 0;
      }).catch(() => {
        ratingsMap[pkg.packageId] = 0;
      })
    );
    await Promise.all(ratingPromises);
    this.packageRatings = ratingsMap;
  }

  handleSortChange(value: string): void {
    this.sortBy = value;
    let sorted = [...this.packages];
    if (value === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    this.filteredPackages = sorted;
  }

  viewPackage(packageId: string): void {
    this.router.navigate([`/packages/${packageId}`]);
  }

  renderRatingStars(rating: number): string[] {
    return Array(5)
      .fill('')
      .map((_, i) => (i < rating ? '#ffc107' : '#e4e5e9'));
  }
}
