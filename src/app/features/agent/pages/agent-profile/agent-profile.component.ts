import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
@Component({
  selector: 'app-agent-profile',
  templateUrl: './agent-profile.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MainHeaderComponent, FooterComponent],
})
export class AgentProfileComponent implements OnInit {
  profileForm!: FormGroup;
  loading = false;
  error: string | null = null;
  success: string | null = null;
  isEditing = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      email: ['', [Validators.required, Validators.email, Validators.minLength(2), Validators.maxLength(25)]],
      companyName: [''],
      address: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
    });

    this.fetchAgentProfile();
  }

  fetchAgentProfile(): void {
    this.loading = true;
    const agentId = localStorage.getItem('userId');
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>(`http://localhost:8087/api/v1/auth/agent/profile/${agentId}`, { headers })
      .subscribe({
        next: (data) => {
          this.profileForm.patchValue(data);
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load profile data';
          this.loading = false;
        },
      });
  }

  onEdit(): void {
    this.isEditing = true;
  }

  onCancel(): void {
    this.isEditing = false;
    this.fetchAgentProfile(); // Reset
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.error = 'Please fill all required fields correctly.';
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = null;

    const agentId = localStorage.getItem('userId');
    const token = localStorage.getItem('authToken');
    const headers = new HttpHeaders()
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json');

    const payload = {
      ...this.profileForm.value,
      agentId,
    };

    this.http.put('http://localhost:8087/api/v1/auth/agent/profile', payload, { headers })
      .subscribe({
        next: () => {
          this.success = 'Profile updated successfully';
          this.isEditing = false;
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to update profile';
          this.loading = false;
        },
      });
  }
}

