import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { AuthContextService } from '../../features/authentication/context/auth-context.service';

@Component({
  selector: 'app-main-header',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './main-header.component.html',
  styleUrl: './main-header.component.css'
})
export class MainHeaderComponent {
  constructor(private authService: AuthContextService, private router: Router) {}

  handleLogout(): void {
    // Call the service logout
    this.authService.logout();
    // Clear localStorage/sessionStorage for safety
    localStorage.clear();
    sessionStorage.clear();
    // Navigate to login or home
    // this.router.navigate(['/home']);
    location.replace('/home');
  }
}
