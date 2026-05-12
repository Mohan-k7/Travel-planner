import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-agent-header',
  standalone:true,
  imports: [RouterModule],
  templateUrl: './agent-header.component.html',
  styleUrls: ['./agent-header.component.css']
})
export class AgentHeaderComponent {
  constructor(private router: Router) {}

  handleBrandClick(event: Event) {
    event.preventDefault();
    const agentRole = localStorage.getItem('userRole');
    const dashboardMap: { [key: string]: string } = {
      'HotelAgent': '/agent/hotel-dashboard',
      'FlightAgent': '/agent/flight-dashboard',
      'TravelAgent': '/agent/travel-dashboard'
    };
    const dashboard = dashboardMap[agentRole || ''];
    if (dashboard) {
      this.router.navigate([dashboard]);
    }
  }

  handleLogout() {
    // Implement your logout logic here, e.g., clearing tokens, calling a service, etc.
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    this.router.navigate(['/agent/login']);
  }
}