import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthApiService } from '../../api/auth-api.service';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HeaderWithAuthComponent } from '../../../../components/header-with-auth/header-with-auth.component';

@Component({
  selector: 'app-login-user',
  templateUrl: './login-user.component.html',
  standalone: true,
  imports: [CommonModule, MainHeaderComponent, FooterComponent, FormsModule, ReactiveFormsModule, HeaderWithAuthComponent]
})
export class LoginUserComponent implements OnInit {
  email: string = '';
  password: string = '';
  loginForm!: FormGroup;
  error: string | null = null;
  validationErrors: any = {};
  loading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthApiService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
// ngOnInit(): void {
//   this.loginForm = this.fb.group({
//     email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
//     password: ['', Validators.required]
//   });
// }

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.error = null;
    this.validationErrors = {};
    this.loading = true;

    const { email, password } = this.loginForm.value;

    try {
      const result = await this.authService.loginUser(email!, password!).toPromise();


      if (result && result.token && result.id && result.name && result.email) {
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('userId', result.id);
        localStorage.setItem('userName', result.name);
        localStorage.setItem('userEmail', result.email);
        this.router.navigate(['/home']);
      } else {
        this.parseError('An error occurred during login. Please try again.');
      }
    } catch (err: any) {
      this.parseError(err.message || 'An error occurred. Please try again.');
    } finally {
      this.loading = false;
    }
  }

  private parseError(raw: string): void {
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'object') {
        this.validationErrors = parsed;
      } else {
        this.error = raw;
      }
    } catch {
      this.error = raw;
    }
  }
}