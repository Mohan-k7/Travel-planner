import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderWithAuthComponent } from './header-with-auth.component';

describe('HeaderWithAuthComponent', () => {
  let component: HeaderWithAuthComponent;
  let fixture: ComponentFixture<HeaderWithAuthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderWithAuthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderWithAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
