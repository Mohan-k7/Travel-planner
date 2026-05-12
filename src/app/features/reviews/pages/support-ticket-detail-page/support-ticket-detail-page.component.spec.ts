import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportTicketDetailPageComponent } from './support-ticket-detail-page.component';

describe('SupportTicketDetailPageComponent', () => {
  let component: SupportTicketDetailPageComponent;
  let fixture: ComponentFixture<SupportTicketDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportTicketDetailPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportTicketDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
