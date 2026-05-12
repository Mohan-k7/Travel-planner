import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MainHeaderComponent, FooterComponent]
})
export class ProfileComponent {
  isEditing = false;
  loading = false;
  error: string | null = null;
  success: string | null = null;

  profile = {
    name: localStorage.getItem('userName') || '',
    email: localStorage.getItem('userEmail') || ''
  };

  originalProfile = { ...this.profile };

  handleEdit(): void {
    this.isEditing = true;
  }

  handleCancel(): void {
    this.isEditing = false;
    this.profile = { ...this.originalProfile };
  }

  async handleSubmit(): Promise<void> {
    this.loading = true;
    this.error = null;
    this.success = null;

    try {
      const userId = localStorage.getItem('userId');

      // Simulated API call
      const updatedProfile = await new Promise<{ name: string; email: string }>((resolve) =>
        setTimeout(() => resolve({ name: this.profile.name, email: this.profile.email }), 1000)
      );

      localStorage.setItem('userName', updatedProfile.name);
      localStorage.setItem('userEmail', updatedProfile.email);
      this.profile = { ...updatedProfile };
      this.originalProfile = { ...updatedProfile };

      this.success = 'Profile updated successfully!';
      this.isEditing = false;
    } catch (err: any) {
      this.error = err?.message || 'Failed to update profile';
    } finally {
      this.loading = false;
    }
  }
}
