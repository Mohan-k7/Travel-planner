import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-header-with-register',
  imports: [],
  standalone:true,
  templateUrl: './header-with-register.component.html',
  styleUrl: './header-with-register.component.css'
})
export class HeaderWithRegisterComponent {
  constructor(private router: Router) {}

  handleRegisterClick() {
    this.router.navigate(['/agent/register']);
  }

  onRegisterHover(event: MouseEvent) {
    (event.target as HTMLElement).style.backgroundColor = '#E67E22';
  }

  onRegisterOut(event: MouseEvent) {
    (event.target as HTMLElement).style.backgroundColor = '#F39C12';
  }
}
