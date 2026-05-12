import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightAgentDashboardComponent } from './flight-agent-dashboard.component';

describe('FlightAgentDashboardComponent', () => {
  let component: FlightAgentDashboardComponent;
  let fixture: ComponentFixture<FlightAgentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightAgentDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightAgentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
