import { Component, Input, OnInit, Renderer2, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth-buttons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-buttons.component.html',
  styleUrls: ['./auth-buttons.component.css']
})
export class AuthButtonsComponent implements OnInit {
  @Input() buttonType: 'login' | 'register' = 'login';

  constructor(
    private router: Router,
    private renderer: Renderer2,
    private el: ElementRef
  ) {}

  ngOnInit(): void {
  }

  handleButtonClick() {
    if (this.buttonType === 'register') {
      this.router.navigate(['/register/user']);
    } else {
      this.router.navigate(['/']);
    }
  }

  handleAgentClick() {
    this.router.navigate(['/agent/login']);
  }

  onPrimaryHover(event: any) {
    this.renderer.setStyle(event.target, 'background-color', '#21a3f3ff');
  }

  onPrimaryOut(event: any) {
    this.renderer.setStyle(event.target, 'background-color', '#21a3f3ff');
  }

  onAgentHover(event: any) {
    this.renderer.setStyle(event.target, 'background-color', '#D68A00');
  }

  onAgentOut(event: any) {
    this.renderer.setStyle(event.target, 'background-color', '#F39C12');
  }
}