import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitReviewsComponent } from './submit-reviews.component';

describe('SubmitReviewsComponent', () => {
  let component: SubmitReviewsComponent;
  let fixture: ComponentFixture<SubmitReviewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitReviewsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmitReviewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
