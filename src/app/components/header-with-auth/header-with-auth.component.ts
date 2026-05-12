import { Component,Input } from '@angular/core';
import { AuthButtonsComponent } from '../auth-buttons/auth-buttons.component';
@Component({
  selector: 'app-header-with-auth',
  imports: [AuthButtonsComponent],
  standalone:true,
  templateUrl: './header-with-auth.component.html',
  styleUrl: './header-with-auth.component.css'
})
export class HeaderWithAuthComponent {
    @Input() buttonType: 'login' | 'register' = 'login';
}
