import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { RegisterUserComponent } from './register-user.component';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthApiService } from '../../api/auth-api.service';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';

describe('RegisterUserComponent', () => {
  let component: RegisterUserComponent;
  let fixture: ComponentFixture<RegisterUserComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthApiService>;

  beforeEach(waitForAsync(() => {
    const spy = jasmine.createSpyObj('AuthApiService', ['registerUser']);

    TestBed.configureTestingModule({
      declarations: [RegisterUserComponent],
      imports: [FormsModule, RouterTestingModule],
      providers: [{ provide: AuthApiService, useValue: spy }]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterUserComponent);
    component = fixture.componentInstance;
    authServiceSpy = TestBed.inject(AuthApiService) as jasmine.SpyObj<AuthApiService>;
    fixture.detectChanges();
  }));

  it('should render registration form inputs and button', () => {
    const nameInput = fixture.debugElement.query(By.css('input[name="name"]')).nativeElement;
    const emailInput = fixture.debugElement.query(By.css('input[name="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[name="password"]')).nativeElement;
    const confirmPasswordInput = fixture.debugElement.query(By.css('input[name="confirmPassword"]')).nativeElement;
    const registerButton = fixture.debugElement.query(By.css('button[type="submit"]')).nativeElement;

    expect(nameInput).toBeTruthy();
    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();
    expect(confirmPasswordInput).toBeTruthy();
    expect(registerButton.textContent.toLowerCase()).toContain('register');
  });

  it('should render register heading', () => {
    const heading = fixture.debugElement.query(By.css('h2')).nativeElement;
    expect(heading.textContent.toLowerCase()).toContain('register');
  });

  it('should update form fields correctly', fakeAsync(() => {
    const nameInput = fixture.debugElement.query(By.css('input[name="name"]')).nativeElement;
    const emailInput = fixture.debugElement.query(By.css('input[name="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[name="password"]')).nativeElement;
    const confirmPasswordInput = fixture.debugElement.query(By.css('input[name="confirmPassword"]')).nativeElement;

    nameInput.value = 'John Doe';
    emailInput.value = 'john@example.com';
    passwordInput.value = 'password123';
    confirmPasswordInput.value = 'password123';

    nameInput.dispatchEvent(new Event('input'));
    emailInput.dispatchEvent(new Event('input'));
    passwordInput.dispatchEvent(new Event('input'));
    confirmPasswordInput.dispatchEvent(new Event('input'));

    tick();
    fixture.detectChanges();

    expect(component.name).toBe('John Doe');
    expect(component.email).toBe('john@example.com');
    expect(component.password).toBe('password123');
    expect(component.confirmPassword).toBe('password123');
  }));

  it('should show required attributes for empty form', () => {
    const nameInput = fixture.debugElement.query(By.css('input[name="name"]')).nativeElement;
    const emailInput = fixture.debugElement.query(By.css('input[name="email"]')).nativeElement;
    const passwordInput = fixture.debugElement.query(By.css('input[name="password"]')).nativeElement;
    const confirmPasswordInput = fixture.debugElement.query(By.css('input[name="confirmPassword"]')).nativeElement;

    expect(nameInput.required).toBeTrue();
    expect(emailInput.required).toBeTrue();
    expect(passwordInput.required).toBeTrue();
    expect(confirmPasswordInput.required).toBeTrue();
  });

  it('should display error for mismatched passwords', fakeAsync(() => {
    component.password = 'password123';
    component.confirmPassword = 'password456';
    component.handleConfirmPasswordChange('password456');
    tick();
    fixture.detectChanges();

    const errorDiv = fixture.debugElement.query(By.css('.alert')).nativeElement;
    expect(errorDiv.textContent).toContain('Passwords do not match.');

    // Match passwords
    component.confirmPassword = 'password123';
    component.handleConfirmPasswordChange('password123');
    tick();
    fixture.detectChanges();

    expect(fixture.debugElement.query(By.css('.alert'))).toBeNull();
  }));

  it('should show success message on registration', fakeAsync(() => {
    const successMessage = 'User registered successfully!';
    authServiceSpy.registerUser.and.returnValue(Promise.resolve(successMessage));


    component.name = 'John Doe';
    component.email = 'john@example.com';
    component.password = 'password123';
    component.confirmPassword = 'password123';
    tick();
    fixture.detectChanges();

    component.handleSubmit();
    tick();
    fixture.detectChanges();

    const successDiv = fixture.debugElement.query(By.css('.alert-success')).nativeElement;
    expect(successDiv.textContent).toContain(successMessage);
  }));

  it('should show error on registration failure', fakeAsync(() => {
    const errorMsg = 'Registration failed.';
    authServiceSpy.registerUser.and.returnValue(Promise.reject(new Error(errorMsg)));
  
    component.name = 'John Doe';
    component.email = 'john@example.com';
    component.password = 'password123';
    component.confirmPassword = 'password123';
  
    component.handleSubmit();
    tick();
    fixture.detectChanges();
  
    const errorDiv = fixture.debugElement.query(By.css('.alert-danger')).nativeElement;
    expect(errorDiv.textContent).toContain(errorMsg);
  }));
});
