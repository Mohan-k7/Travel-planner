import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { HeaderWithLoginComponent } from '../../../../components/header-with-login/header-with-login.component';
@Component({
  selector: 'app-register-agent',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MainHeaderComponent,
    FooterComponent,
    HeaderWithLoginComponent
  ],
  templateUrl: './register-agent.component.html',
  styles: [`
    .container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: #FFF3E0;
      font-family: 'Arial, sans-serif';
    }
    main {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
    }
    .form-wrapper {
      width: 100%;
      max-width: 600px;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
      padding: 40px;
    }
    h1, h2 {
      text-align: center;
      color: #000;
    }
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #333;
    }
    input, select, textarea {
      width: 100%;
      padding: 12px;
      font-size: 14px;
      margin-bottom: 10px;
      border: 1px solid #ccc;
      border-radius: 8px;
      resize: vertical;
    }
    .error {
      color: #E74C3C;
      font-size: 12px;
      margin-bottom: 12px;
    }
    .message {
      padding: 16px;
      border-radius: 8px;
      font-size: 14px;
      margin-bottom: 20px;
      text-align: center;
    }
    .success {
      background-color: #D4EDDA;
      color: #155724;
    }
    .failure {
      background-color: #FDEDEC;
      color: #E74C3C;
    }
    button {
      width: 100%;
      background-color: #F39C12;
      color: white;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
    button:hover {
      background-color: #E67E22;
    }
    .login-link {
      text-align: center;
      margin-top: 16px;
      font-size: 13px;
    }
    .login-link a {
      color: #F39C12;
      font-weight: 600;
      text-decoration: none;
    }
  `]
})
export class RegisterAgentComponent {
  agentForm: FormGroup;
  loading = false;
  success: string | null = null;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.agentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      email: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      password: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(25)]],
      confirmPassword: ['', [Validators.required]],
      companyName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
      agentType: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
      address: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value 
      ? null : { mismatch: true };
  }

  async onSubmit() {
    console.log('Form status:', this.agentForm.status);
    console.log('Form value:', this.agentForm.value);
    if (this.agentForm.invalid) {
      this.agentForm.markAllAsTouched();
      this.error = 'Please fill all required fields correctly.';
      return;
    }

    this.loading = true;
    this.success = null;
    this.error = null;

    const formValue = this.agentForm.value;
    const registrationData = {
      name: formValue.name,
      email: formValue.email,
      passwordHash: formValue.password,
      agentType: formValue.agentType,
      companyName: formValue.companyName,
      address: formValue.address,
      phoneNumber: formValue.phoneNumber
    };

    try {
      // Use backend URL and correct endpoint
      const response: any = await this.http.post('http://localhost:8087/api/v1/auth/register/agent', registrationData, { responseType: 'text' }).toPromise();
      this.success = typeof response === 'string' ? response : 'Agent registered successfully!';
      this.error = null;
      setTimeout(() => {
        this.router.navigate(['/agent/login'], {
          state: { message: 'Registration successful! Please login to continue.' }
        });
      }, 4000);
    } catch (err: any) {
      this.error = typeof err?.error === 'string' ? err.error : (err?.error?.message || 'Registration failed. Please try again.');
      this.success = null;
    } finally {
      this.loading = false;
    }
  }
}
