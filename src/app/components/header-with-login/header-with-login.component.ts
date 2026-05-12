import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-header-with-login',
  imports: [],
  standalone:true,
  templateUrl: './header-with-login.component.html',
  styleUrl: './header-with-login.component.css'
})
export class HeaderWithLoginComponent {
     constructor(private router: Router) {}

  handleLoginClick() {
    this.router.navigate(['/agent/login']);
  }

  onLoginHover(event: MouseEvent) {
    (event.target as HTMLElement).style.backgroundColor = '#E67E22';
  }

  onLoginOut(event: MouseEvent) {
    (event.target as HTMLElement).style.backgroundColor = '#F39C12';
  }
}
