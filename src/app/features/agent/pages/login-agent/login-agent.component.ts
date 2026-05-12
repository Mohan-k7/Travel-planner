import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthApiService } from '../../../authentication/api/auth-api.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { HeaderWithRegisterComponent } from '../../../../components/header-with-register/header-with-register.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login-agent',
  standalone: true,
  imports: [MainHeaderComponent, FooterComponent, CommonModule, ReactiveFormsModule, FormsModule, HeaderWithRegisterComponent, RouterModule],
  templateUrl: './login-agent.component.html',
  styleUrls: ['./login-agent.component.css']
})
export class LoginAgentComponent implements OnInit {

  loginForm: FormGroup;
  error: string | null = null;
  validationErrors: any = {};
  loading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthApiService,
    private fb: FormBuilder
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
  }

  handleSubmit(): void {
    if (this.loginForm.valid) {
      this.error = null;
      this.validationErrors = {};
      this.loading = true;

      const { email, password } = this.loginForm.value;

      this.authService.loginAgent(email, password)
        .subscribe({
          next: (response) => {
            this.loading = false;
            const dashboardMap: { [key: string]: string } = {
              'HotelAgent': '/agent/hotel-dashboard',
              'FlightAgent': '/agent/flight-dashboard',
              'TravelAgent': '/agent/travel-dashboard'
            };

            const dashboard = dashboardMap[response.role || ''];
            if (dashboard) {
              this.router.navigate([dashboard]);
            } else {
              this.error = 'Invalid agent role';
            }
          },
          error: (err) => {
            this.loading = false;
            try {
              const errorObj = JSON.parse(err.message);
              if (typeof errorObj === 'object') {
                this.validationErrors = errorObj;
              } else {
                this.error = err.message || 'An error occurred during login. Please try again.';
              }
            } catch (e) {
              this.error = err.message || 'An error occurred during login. Please try again.';
            }
          }
        });
    }
  }
}

// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
// import { HttpClient } from '@angular/common/http';
// import { MainHeaderComponent } from '../../../../components/main-header/main-header.component';
// import { FooterComponent } from '../../../../components/footer/footer.component';
// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ReactiveFormsModule } from '@angular/forms';
// import { HeaderWithRegisterComponent } from '../../../../components/header-with-register/header-with-register.component';
// @Component({
//   selector: 'app-login-agent',
//   standalone: true,
//   imports: [MainHeaderComponent, FooterComponent, CommonModule, FormsModule, ReactiveFormsModule, HeaderWithRegisterComponent],
//   templateUrl: './login-agent.component.html'
// })
// export class LoginAgentComponent {
//   loginForm: FormGroup;
//   error: string | null = null;
//   validationErrors: any = {};
//   loading = false;

//   constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', Validators.required]
//     });
//   }
//  onMouseOver(event: Event): void {
//   const target = event.target as HTMLElement;
//   target.style.backgroundColor = '#E67E22';
// }

// onMouseOut(event: Event): void {
//   const target = event.target as HTMLElement;
//   target.style.backgroundColor = '#F39C12';
// }

//   async handleSubmit() {
//     if (this.loginForm.invalid) return;

//     this.error = null;
//     this.validationErrors = {};
//     this.loading = true;

//     const { email, password } = this.loginForm.value;

//     try {
//       const response: any = await this.http.post('/api/agent/login', { email, password }).toPromise();

//       if (response?.success && response?.user) {
//         localStorage.setItem('agentToken', response.token);
//         localStorage.setItem('agentRole', response.user.role);

//         const dashboardMap: any = {
//           HotelAgent: '/agent/hotel-dashboard',
//           FlightAgent: '/agent/flight-dashboard',
//           TravelAgent: '/agent/travel-dashboard'
//         };
//         const dashboard = dashboardMap[response.user.role];
//         if (dashboard) {
//           this.router.navigate([dashboard]);
//         } else {
//           throw new Error('Invalid agent role');
//         }
//       } else {
//         throw new Error(response?.error || 'Login failed');
//       }
//     } catch (err: any) {
//       try {
//         const errorObj = JSON.parse(err?.error || err?.message);
//         if (typeof errorObj === 'object') {
//           this.validationErrors = errorObj;
//         } else {
//           this.error = err?.error || err?.message || 'Login failed';
//         }
//       } catch {
//         this.error = err?.error || err?.message || 'Login failed';
//       }
//     } finally {
//       this.loading = false;
//     }
//   }
// }
