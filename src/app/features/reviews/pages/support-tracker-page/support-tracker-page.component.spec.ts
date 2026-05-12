import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportTrackerPageComponent } from './support-tracker-page.component';

describe('SupportTrackerPageComponent', () => {
  let component: SupportTrackerPageComponent;
  let fixture: ComponentFixture<SupportTrackerPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportTrackerPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportTrackerPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
