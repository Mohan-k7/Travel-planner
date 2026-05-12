import { Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // User Auth
  {
    path: 'login',
    loadComponent: () =>
      import('./features/authentication/pages/login-user/login-user.component')
        .then(m => m.LoginUserComponent)
  },
  {
    path: 'register/user',
    loadComponent: () =>
      import('./features/authentication/pages/register-user/register-user.component')
        .then(m => m.RegisterUserComponent)
  },

  // Agent Auth
  {
    path: 'agent/login',
    loadComponent: () =>
      import('./features/agent/pages/login-agent/login-agent.component')
        .then(m => m.LoginAgentComponent)
  },
  {
    path: 'agent/register',
    loadComponent: () =>
      import('./features/agent/pages/register-agent/register-agent.component')
        .then(m => m.RegisterAgentComponent)
  },

  // Auth-Guarded Routes
  {
    path: 'home',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/authentication/pages/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'profile',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/authentication/pages/profile/profile.component')
        .then(m => m.ProfileComponent)
  },

  // Hotel & Flight
  {
    path: 'hotels',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/hotelandflightbooking/pages/hotel-list/hotel-list.component')
        .then(m => m.HotelListComponent)
  },
  {
    path: 'hotels/:hotelId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/hotelandflightbooking/pages/view-hotel/view-hotel.component')
        .then(m => m.ViewHotelComponent)
  },
  {
    path: 'rooms/:roomId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/hotelandflightbooking/pages/view-room/view-room.component')
        .then(m => m.ViewRoomComponent)
  },
  {
    path: 'flights',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/hotelandflightbooking/pages/flight-list/flight-list.component')
        .then(m => m.FlightListComponent)
  },
  {
    path: 'flights/:flightId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/hotelandflightbooking/pages/view-flight/view-flight.component')
        .then(m => m.ViewFlightComponent)
  },

  // Packages
  {
    path: 'packages',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/travelpackage/pages/package-list/package-list.component')
        .then(m => m.PackageListComponent)
  },
  {
    path: 'packages/:packageId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/travelpackage/pages/view-package/view-package.component')
        .then(m => m.ViewPackageComponent)
  },

  // Bookings
  {
    path: 'bookings',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/bookings/pages/booking/booking.component')
        .then(m => m.BookingComponent)
  },

  // Payments
  {
    path: 'mypayments',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/payment-list/payment-list.component')
        .then(m => m.PaymentListComponent)
  },
  {
    path: 'payment/select',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/payment-method-selection/payment-method-selection.component')
        .then(m => m.PaymentMethodSelectionComponent)
  },
  {
    path: 'payment/card',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/card-payment-form/card-payment-form.component')
        .then(m => m.CardPaymentFormComponent)
  },
  {
    path: 'payment/upi',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/upi-payment-form/upi-payment-form.component')
        .then(m => m.UpiPaymentFormComponent)
  },
  {
    path: 'payment/netbanking',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/net-banking-payment-form/net-banking-payment-form.component')
        .then(m => m.NetBankingPaymentFormComponent)
  },
  {
    path: 'payment/success',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/payments/pages/payment-success/payment-success.component')
        .then(m => m.PaymentSuccessComponent)
  },

  // Support
  {
    path: 'support/:bookingId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/reviews/pages/support-page/support-page.component')
        .then(m => m.SupportPageComponent)
  },
  {
    path: 'support',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/reviews/pages/support-tracker-page/support-tracker-page.component')
        .then(m => m.SupportTrackerPageComponent)
  },
  {
    path: 'support/details/:ticketId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/reviews/pages/support-ticket-detail-page/support-ticket-detail-page.component')
        .then(m => m.SupportTicketDetailPageComponent)
  },
  {
    path: 'agent/resolve-ticket/:ticketId',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/reviews/pages/resolve-ticket-page/resolve-ticket-page.component')
        .then(m => m.ResolveTicketPageComponent)
  },

  // Agent Dashboards
  {
    path: 'agent/profile',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/agent/pages/agent-profile/agent-profile.component')
        .then(m => m.AgentProfileComponent)
  },
  {
    path: 'agent/hotel-dashboard',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/agent/pages/hotel-agent-dashboard/hotel-agent-dashboard.component')
        .then(m => m.HotelAgentDashboardComponent)
  },
  {
    path: 'agent/flight-dashboard',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/agent/pages/flight-agent-dashboard/flight-agent-dashboard.component')
        .then(m => m.FlightAgentDashboardComponent)
  },
  {
    path: 'agent/travel-dashboard',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/agent/pages/travel-agent-dashboard/travel-agent-dashboard.component')
        .then(m => m.TravelAgentDashboardComponent)
  },


];
