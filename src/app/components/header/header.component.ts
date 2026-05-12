import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  standalone:true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
    @Input() buttonType: 'login' | 'register' = 'login';

  constructor(private router: Router) {}

  handleButtonClick() {
    if (this.buttonType === 'register') {
      this.router.navigate(['/register/user']);
    } else {
      this.router.navigate(['/']);
    }
  }
}
