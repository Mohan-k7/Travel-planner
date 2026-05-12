import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelAgentDashboardComponent } from './travel-agent-dashboard.component';

describe('TravelAgentDashboardComponent', () => {
  let component: TravelAgentDashboardComponent;
  let fixture: ComponentFixture<TravelAgentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelAgentDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelAgentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
