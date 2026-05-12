import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveTicketPageComponent } from './resolve-ticket-page.component';

describe('ResolveTicketPageComponent', () => {
  let component: ResolveTicketPageComponent;
  let fixture: ComponentFixture<ResolveTicketPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResolveTicketPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolveTicketPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
