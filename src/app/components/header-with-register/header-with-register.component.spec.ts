import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderWithRegisterComponent } from './header-with-register.component';

describe('HeaderWithRegisterComponent', () => {
  let component: HeaderWithRegisterComponent;
  let fixture: ComponentFixture<HeaderWithRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderWithRegisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderWithRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
