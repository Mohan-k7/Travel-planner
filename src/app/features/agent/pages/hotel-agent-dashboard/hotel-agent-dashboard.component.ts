import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { Observable } from 'rxjs';
import { AgentHeaderComponent } from '../../../../components/agent-header/agent-header.component';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

interface Hotel {
  hotelId: number;
  hotelName: string;
  location: string;
  type: string;
  lowerCost: number;
  upperCost: number;
  costRange: number;
  rooms?: Room[];
}

interface Room {
  roomId: number;
  roomName: string;
  roomType: string;
  pricePerNight: number;
  maxOccupancy: number;
  foodOption: string;
  ammenities: string[];
}

interface Booking {
  bookingId: number;
  room: Room;
  totalAmount: number;
  bookingDate: string;
  status: string;
}

interface SupportTicket {
  ticketId: number;
  userId: string;
  bookingId: number;
  issue: string;
  status: string;
  createdDate: string;
}

interface HotelImage {
  id: string;
  contentType: string;
  imageData: string;
}

interface RoomImage {
  id: string;
  contentType: string;
  imageData: string;
}

interface RoomImages {
  [roomId: number]: RoomImage[];
}

@Component({
  selector: 'app-hotel-agent-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MainHeaderComponent, FooterComponent, AgentHeaderComponent, NgbCarouselModule, RouterLink],
  templateUrl: './hotel-agent-dashboard.component.html',
  styleUrls: ['./hotel-agent-dashboard.component.css']
})
export class HotelAgentDashboardComponent implements OnInit {
  hotel: Hotel | null = null;
  hotelId: number = 0;
  bookings: Booking[] = [];
  loading: boolean = false;
  error: string | null = null;
  activeTab: string = 'bookings';
  hotelImages: HotelImage[] = [];
  roomImages: RoomImages = {};
  newAmenity: string = '';
  supportTickets: SupportTicket[] = [];
  hotelForm: FormGroup;
  roomForm: FormGroup;
  API_BASE_URL: string = 'http://localhost:8087/api/v1';

  constructor(
    private router: Router,
    private http: HttpClient,
    private fb: FormBuilder
  ) {
    this.hotelForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      type: ['', Validators.required],
      lowerCost: ['', [Validators.required, Validators.min(0)]],
      upperCost: ['', [Validators.required, Validators.min(0)]],
      costRange: ['', [Validators.required, Validators.min(0)]]
    });

    this.roomForm = this.fb.group({
      roomName: ['', Validators.required],
      roomType: ['', Validators.required],
      pricePerNight: ['', [Validators.required, Validators.min(0)]],
      maxOccupancy: ['', [Validators.required, Validators.min(1)]],
      foodOption: ['', Validators.required],
      ammenities: [[]]
    });
  }

  ngOnInit(): void {
    this.fetchHotelId();
    this.fetchSupportTickets();
  }

  fetchHotelId(): void {
    const agentId = localStorage.getItem('userId');
    if (!agentId) {
      this.error = 'Agent ID not found in localStorage.';
      return;
    }

    this.loading = true;
    this.error = null;

    this.getHotelId(agentId).subscribe({
      next: (id: number) => {
      this.hotelId = id;
      if (id !== 0) {
        this.fetchHotelDetails(id);
        this.fetchHotelBookings(id);
        this.fetchHotelImages(id);
      }
      this.loading = false;
      },
      error: (err: { message?: string }) => {
      this.error = err.message || 'Failed to fetch hotel ID.';
      this.loading = false;
      }
    });
  }

  fetchHotelDetails(hotelId: number): void {
    this.getHotelDetails(hotelId).subscribe({
      next: (hotelData: Hotel) => {
      this.hotel = hotelData;
      const patchValue: {
        name: string;
        location: string;
        type: string;
        lowerCost: number | string;
        upperCost: number | string;
        costRange: number | string;
      } = {
        name: hotelData.hotelName || '',
        location: hotelData.location || '',
        type: hotelData.type || '',
        lowerCost: hotelData.lowerCost || '',
        upperCost: hotelData.upperCost || '',
        costRange: hotelData.costRange || ''
      };
      this.hotelForm.patchValue(patchValue);
      this.fetchRoomImagesForHotel(hotelData);
      },
      error: (err: { message?: string }) => {
      this.error = err.message || 'Failed to fetch hotel details.';
      }
    });
  }

fetchHotelBookings(hotelId: number): void {
  this.loading = true;
  this.error = null;

  const token = localStorage.getItem('authToken');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  this.http.get<Booking[]>(`${this.API_BASE_URL}/hotel/hotel_agent/booking/byHotelId/${hotelId}`, { headers })
    .subscribe({
      next: (bookings) => {
        this.bookings = bookings; // Assign the bookings array
        this.loading = false;
      },
      error: (err) => {
        // Check if the error is a 404
        if (err.status === 404) {
          this.bookings = []; // Set bookings to an empty array
          this.error = null; // Clear any previous error messages
          console.log('No bookings found for hotel ID:', hotelId);
        } else {
          this.error = err.message || 'Failed to fetch hotel bookings.';
        }
        this.loading = false;
      }
    });
}

  fetchHotelImages(hotelId: number): void {
    this.getHotelImages(hotelId).subscribe({
      next: (images: HotelImage[]) => {
      this.hotelImages = images;
      },
      error: (err: { message?: string }) => {
      this.error = err.message || 'Failed to fetch hotel images.';
      }
    });
  }

  fetchRoomImagesForHotel(hotel: Hotel): void {
    if (hotel?.rooms) {
      hotel.rooms.forEach(room => {
        this.getRoomImages(room.roomId).subscribe({
          next: (images: RoomImage[]) => {
            this.roomImages = {
              ...this.roomImages,
              [room.roomId]: images
            };
          },
          error: (err: { message?: string }) => {
            console.error(`Failed to fetch images for room ${room.roomId}:`, err);
          }
        });
      });
    }
  }

  fetchSupportTickets(): void {
    const agentId = localStorage.getItem('userId');
    if (!agentId) {
      this.error = 'Agent ID not found in localStorage.';
      return;
    }

    this.getAgentSupportTickets(agentId).subscribe({
      next: (tickets: SupportTicket[]): void => {
      this.supportTickets = tickets;
      },
      error: (err: { message?: string }): void => {
      this.error = err.message || 'Failed to fetch support tickets.';
      }
    });
  }

  handleHotelSubmit(): void {
    if (this.hotelForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = null;
    const agentId = localStorage.getItem('userId');
    if (!agentId) {
      this.error = 'Agent ID not found in localStorage.';
      this.loading = false;
      return;
    }

    this.addHotel(agentId, this.hotelForm.value).subscribe({
      next: (response: any): void => {
      this.fetchHotelId(); // Refresh hotel data
      this.activeTab = 'hotel'; // Switch to hotel tab
      this.loading = false;
      },
      error: (err: { message?: string }): void => {
      this.error = err.message || 'Failed to save hotel.';
      this.loading = false;
      }
    });
  }

  handleRoomSubmit(): void {
    console.log('hotelId:', this.hotelId);
    if (this.roomForm.invalid || !this.hotelId) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface AddRoomResponse {
      // Define properties if known, else keep as any or unknown
      [key: string]: any;
    }

    interface AddRoomError {
      message?: string;
      [key: string]: any;
    }

    this.addRoom(this.hotelId, this.roomForm.value).subscribe({
      next: (response: AddRoomResponse) => {
      this.fetchHotelId(); // Refresh hotel data
      this.roomForm.reset();
      this.roomForm.patchValue({ ammenities: [] });
      this.loading = false;
      },
      error: (err: AddRoomError) => {
      this.error = err.message || 'Failed to add room.';
      this.loading = false;
      }
    });
  }

  handleDeleteRoom(roomId: number): void {
    if (!window.confirm('Are you sure you want to delete this room?')) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface DeleteRoomResponse {
      // Define properties if known, else keep as any or unknown
      [key: string]: any;
    }

    interface DeleteRoomError {
      message?: string;
      [key: string]: any;
    }

    this.deleteRoom(roomId, this.hotelId).subscribe({
      next: (response: DeleteRoomResponse) => {
      this.fetchHotelId(); // Refresh hotel data
      this.loading = false;
      },
      error: (err: DeleteRoomError) => {
      this.error = err.message || 'Failed to delete room.';
      this.loading = false;
      }
    });
  }

  handleImageUpload(event: any): void {
    const files: FileList = event.target.files;
    if (files.length === 0 || !this.hotelId) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface UploadHotelImagesResponse {
      // Define properties if known, else keep as any or unknown
      [key: string]: any;
    }

    interface UploadHotelImagesError {
      message?: string;
      [key: string]: any;
    }

    this.uploadHotelImages(this.hotelId, Array.from(files)).subscribe({
      next: (response: UploadHotelImagesResponse) => {
      this.fetchHotelImages(this.hotelId);
      this.loading = false;
      },
      error: (err: UploadHotelImagesError) => {
      this.error = err.message || 'Failed to upload images.';
      this.loading = false;
      }
    });
  }

  handleDeleteImage(imageId: string): void {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface DeleteHotelImageResponse {
      // Define properties if known, else keep as any or unknown
      [key: string]: any;
    }

    interface DeleteHotelImageError {
      message?: string;
      [key: string]: any;
    }

    this.deleteHotelImage(this.hotelId, imageId).subscribe({
      next: (response: DeleteHotelImageResponse) => {
      this.fetchHotelImages(this.hotelId);
      this.loading = false;
      },
      error: (err: DeleteHotelImageError) => {
      this.error = err.message || 'Failed to delete image.';
      this.loading = false;
      }
    });
  }

  handleRoomImageUpload(roomId: number, event: any): void {
    const files: FileList = event.target.files;
    if (files.length === 0) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface UploadRoomImagesResponse {
      // Define properties if known, else keep as any or unknown
      [key: string]: any;
    }

    interface UploadRoomImagesError {
      message?: string;
      [key: string]: any;
    }

    interface GetRoomImagesError {
      message?: string;
      [key: string]: any;
    }

    this.uploadRoomImages(roomId, Array.from(files)).subscribe({
      next: (response: UploadRoomImagesResponse) => {
      this.getRoomImages(roomId).subscribe({
        next: (images: RoomImage[]) => {
        this.roomImages = {
          ...this.roomImages,
          [roomId]: images
        };
        this.loading = false;
        },
        error: (err: GetRoomImagesError) => {
        this.error = err.message || 'Failed to fetch room images.';
        this.loading = false;
        }
      });
      },
      error: (err: UploadRoomImagesError) => {
      this.error = err.message || 'Failed to upload room images.';
      this.loading = false;
      }
    });
  }

  handleDeleteRoomImage(roomId: number, imageId: string): void {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return;
    }

    this.loading = true;
    this.error = null;

    interface DeleteRoomImageResponse {
      [key: string]: any;
    }

    interface DeleteRoomImageError {
      message?: string;
      [key: string]: any;
    }

    interface GetRoomImagesError {
      message?: string;
      [key: string]: any;
    }

    this.deleteRoomImage(roomId, imageId).subscribe({
      next: (response: DeleteRoomImageResponse) => {
      this.getRoomImages(roomId).subscribe({
        next: (images: RoomImage[]) => {
        this.roomImages = {
          ...this.roomImages,
          [roomId]: images
        };
        this.loading = false;
        },
        error: (err: GetRoomImagesError) => {
        this.error = err.message || 'Failed to fetch room images.';
        this.loading = false;
        }
      });
      },
      error: (err: DeleteRoomImageError) => {
      this.error = err.message || 'Failed to delete room image.';
      this.loading = false;
      }
    });
  }

  handleAddAmenity(event: Event): void {
    event.preventDefault();
    if (this.newAmenity.trim()) {
      const currentAmenities = this.roomForm.get('ammenities')?.value || [];
      this.roomForm.patchValue({
        ammenities: [...currentAmenities, this.newAmenity.trim()]
      });
      this.newAmenity = '';
    }
  }

  handleRemoveAmenity(amenityToRemove: string): void {
    const currentAmenities = this.roomForm.get('ammenities')?.value || [];
    this.roomForm.patchValue({
      ammenities: currentAmenities.filter((amenity: string) => amenity !== amenityToRemove)
    });
  }

  // API Service Methods (using HttpClient)
  private getHotelId(agentId: string): Observable<number> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get<number>(`${this.API_BASE_URL}/auth/hotel_agent/getHotelId/${agentId}`, { headers });
  }

  private getHotelDetails(hotelId: number): Observable<Hotel> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get<Hotel>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/id?id=${hotelId}`, { headers });
  }

  private getHotelBookings(hotelId: number): Observable<Booking[]> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get<Booking[]>(`${this.API_BASE_URL}/hotel/hotel_agent/booking/byHotelId/${hotelId}`, { headers });
  }

  private addRoom(hotelId: number, roomData: any): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.post(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/addroom?hotelId=${hotelId}`, roomData, { headers, responseType: 'text' });
  }

  private deleteRoom(roomId: number, hotelId: number): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.delete(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/deleteroom?roomId=${roomId}&hotelId=${hotelId}`, { headers, responseType: 'text' });
  }

  private addHotel(agentId: string, hotelData: any): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.post(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/addhotel/${agentId}`, hotelData, { headers, responseType: 'text' });
  }

  private uploadHotelImages(hotelId: number, files: File[]): Observable<any> {
    const token = localStorage.getItem('authToken');
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images`, formData, { headers });
  }

  private getHotelImages(hotelId: number): Observable<HotelImage[]> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get<HotelImage[]>(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images`, { headers });
  }

  private deleteHotelImage(hotelId: number, imageId: string): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.delete(`${this.API_BASE_URL}/hotel/hotel_agent/hotel/${hotelId}/images/${imageId}`, { headers });
  }

  private getRoomImages(roomId: number): Observable<RoomImage[]> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get<RoomImage[]>(`${this.API_BASE_URL}/hotel/hotel_agent/room/${roomId}/images`, { headers });
  }

  private uploadRoomImages(roomId: number, files: File[]): Observable<any> {
    const token = localStorage.getItem('authToken');
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(`${this.API_BASE_URL}/hotel/hotel_agent/${roomId}/hotel/images`, formData, { headers });
  }

  private deleteRoomImage(roomId: number, imageId: string): Observable<any> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.delete(`${this.API_BASE_URL}/hotel/hotel_agent/${roomId}/hotel/images/${imageId}`, { headers });
  }

  private getAgentSupportTickets(agentId: string): Observable<SupportTicket[]> {
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get<SupportTicket[]>(`${this.API_BASE_URL}/support/agent/support-tickets/${agentId}`, { headers });
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  navigateToResolveTicket(ticketId: number): void {
    this.router.navigate([`/agent/resolve-ticket/${ticketId}`]);
  }
}