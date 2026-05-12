import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { LoginUserComponent } from './login-user.component';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthApiService } from '../../api/auth-api.service';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';

describe('LoginUserComponent', () => {
  let component: LoginUserComponent;
  let fixture: ComponentFixture<LoginUserComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthApiService>;

  beforeEach(waitForAsync(() => {
    const spy = jasmine.createSpyObj('AuthService', ['loginUser']);

    TestBed.configureTestingModule({
      declarations: [LoginUserComponent],
      imports: [FormsModule, RouterTestingModule],
      providers: [
        { provide: AuthApiService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginUserComponent);
    component = fixture.componentInstance;
    authServiceSpy = TestBed.inject(AuthApiService) as jasmine.SpyObj<AuthApiService>;
    fixture.detectChanges();
  }));

  it('should render login form elements', () => {
    const emailInput = fixture.debugElement.query(By.css('input[type="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[type="password"]')).nativeElement;
    const loginButton = fixture.debugElement.query(By.css('button[type="submit"]')).nativeElement;

    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();
    expect(loginButton.textContent.toLowerCase()).toContain('login');
  });

  it('should render login heading', () => {
    const heading = fixture.debugElement.query(By.css('h2')).nativeElement;
    expect(heading.textContent.toLowerCase()).toContain('login');
  });

  it('should update input fields correctly', fakeAsync(() => {
    const emailInput = fixture.debugElement.query(By.css('input[type="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[type="password"]')).nativeElement;

    emailInput.value = 'test@example.com';
    emailInput.dispatchEvent(new Event('input'));
    passwordInput.value = 'password123';
    passwordInput.dispatchEvent(new Event('input'));
    tick();
    fixture.detectChanges();

    expect(component.email).toBe('test@example.com');
    expect(component.password).toBe('password123');
  }));

  it('should block submission when fields are empty', fakeAsync(() => {
    component.email = '';
    component.password = '';
    fixture.detectChanges();

    const form = fixture.debugElement.query(By.css('form')).nativeElement;
    form.dispatchEvent(new Event('submit'));
    tick();
    fixture.detectChanges();

    expect(component.email).toBe('');
    expect(component.password).toBe('');
    expect(form.checkValidity()).toBe(false); // Requires HTML5 validation attributes to be present
  }));

  it('should show error message on failed login', fakeAsync(() => {
    const errorMsg = 'Invalid credentials';
    authServiceSpy.loginUser.and.returnValue(throwError(() => new Error(errorMsg)));
  
    component.email = 'test@example.com';
    component.password = 'wrongpassword';
    fixture.detectChanges();
  
    const form = fixture.debugElement.query(By.css('form')).nativeElement;
    form.dispatchEvent(new Event('submit'));
    tick();
    fixture.detectChanges();
  
    const errorDiv = fixture.debugElement.query(By.css('.alert-danger')).nativeElement;
    expect(errorDiv.textContent).toContain(errorMsg);
  }));
});
