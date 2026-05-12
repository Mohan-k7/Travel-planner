import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HotelApiService } from '../../api/hotel-api.service';
import { firstValueFrom } from 'rxjs';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-view-room',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, FormsModule, NgbCarouselModule],
  templateUrl: './view-room.component.html'
})
export class ViewRoomComponent implements OnInit {
  roomId!: string;
  room: any = null;
  roomImages: any[] = [];
  loading = true;
  error: string | null = null;
  isProcessing = false;
  checkoutError: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelApi: HotelApiService
  ) {}

  ngOnInit(): void {
    this.roomId = this.route.snapshot.paramMap.get('roomId') || '';
    if (this.roomId) {
      this.loadRoomDetails();
    } else {
      this.error = 'Room ID is missing.';
      this.loading = false;
    }
  }

  private async loadRoomDetails(): Promise<void> {
    try {
      const roomData = await firstValueFrom(this.hotelApi.getRoomById(this.roomId));
      const images = await firstValueFrom(this.hotelApi.getRoomImages(this.roomId));

      this.room = roomData;
      this.roomImages = images;
      this.loading = false;
    } catch (err) {
      this.error = 'Failed to fetch room details. Please try again.';
      this.loading = false;
    }
  }

  async handleCheckout(): Promise<void> {
    this.isProcessing = true;
    this.checkoutError = null;

    try {
      const userId = localStorage.getItem('userId');
      const hotelId = sessionStorage.getItem('currentHotelId');

      if (!hotelId) throw new Error('Hotel information is missing.');

      const response = await firstValueFrom(
        this.hotelApi.checkout(userId || '', hotelId || '', this.room.roomId)
      );

      this.router.navigate(['/payment/select'], {
        state: { paymentResponse: response }
      });
    } catch (err: any) {
      this.checkoutError = err.message || 'Failed to process checkout.';
      console.error('Checkout error:', err);
    } finally {
      this.isProcessing = false;
    }
  }
}
