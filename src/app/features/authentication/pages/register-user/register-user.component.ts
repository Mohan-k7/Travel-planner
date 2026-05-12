import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HeaderComponent } from '../../../../components/header/header.component';
@Component({
  selector: 'app-register-user',
  templateUrl: './register-user.component.html',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, FormsModule, ReactiveFormsModule, NgbModule, HeaderComponent]
})
export class RegisterUserComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  message: string | null = null;
  error: string | null = null;
  loading = false;

  constructor(private router: Router, private http: HttpClient) {}

  handlePasswordChange(value: string): void {
    this.password = value;
    if (this.confirmPassword) {
      this.error = this.password !== this.confirmPassword ? 'Passwords do not match.' : null;
    }
  }

  handleConfirmPasswordChange(value: string): void {
    this.confirmPassword = value;
    if (this.password) {
      this.error = this.password !== this.confirmPassword ? 'Passwords do not match.' : null;
    }
  }

  async handleSubmit(): Promise<void> {
    this.message = null;

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    this.loading = true;
    this.error = null;

    const userData = {
      name: this.name,
      email: this.email,
      passwordHash: this.password
    };

    try {
      // Use full backend URL with port 8087
      const response: any = await this.http.post('http://localhost:8087/api/v1/auth/register/user', userData, { responseType: 'text' }).toPromise();
      this.message = typeof response === 'string' ? response : 'User registered successfully!';
      this.error = null;
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 2000);
    } catch (err: any) {
      // Show backend error string if present, otherwise generic error
      this.error = typeof err?.error === 'string' ? err.error : (err?.error?.message || 'Registration failed. Please try again.');
      this.message = null;
    } finally {
      this.loading = false;
    }
  }
}
