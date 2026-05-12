import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  token: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (loginFunction: (email: string, password?: string) => Promise<any>, email: string, password?: string) => Promise<any>;
  logout: () => void;
  isAuthenticated: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthContextService {
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$: Observable<User | null> = this.userSubject.asObservable();
  private loadingSubject = new BehaviorSubject<boolean>(true);
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();
  private initializedSubject = new BehaviorSubject<boolean>(false);
  public initialized$: Observable<boolean> = this.initializedSubject.asObservable();

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    if (!this.initializedSubject.value) {
      const token = localStorage.getItem('authToken');
      if (token) {
        const id = localStorage.getItem('userId');
        const name = localStorage.getItem('userName');
        const email = localStorage.getItem('userEmail');
        const role = localStorage.getItem('userRole');

        if (id && name && email && token) {
          const userData: User = {
            id: id,
            name: name,
            email: email,
            role: role || undefined,
            token: token
          };
          this.setUser(userData);
        } else {
          this.clearLocalStorage();
        }
      }
      this.initializedSubject.next(true);
      this.loadingSubject.next(false);
    }
  }

  public login(loginFunction: (email: string, password?: string) => Promise<any>, email: string, password?: string): Promise<any> {
    this.loadingSubject.next(true);
    return loginFunction(email, password)
      .then(response => {
        if (response && response.token) {
          const userData = {
            id: response.id,
            name: response.name,
            email: response.email,
            role: response.role,
            token: response.token
          };

          const requiredFields: (keyof typeof userData)[] = ['id', 'name', 'email', 'token'];
          const missingFields = requiredFields.filter(field => !userData[field]);

          if (missingFields.length > 0) {
            throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
          }

          localStorage.setItem('userId', userData.id);
          localStorage.setItem('userName', userData.name);
          localStorage.setItem('userEmail', userData.email);
          localStorage.setItem('authToken', userData.token);
          if (userData.role) {
            localStorage.setItem('userRole', userData.role);
          }

          this.setUser(userData);
          return { success: true, user: userData };
        } else {
          return { success: false, error: response.message || 'Invalid credentials' };
        }
      })
      .catch(error => {
        console.error('Login error:', error);
        return {
          success: false,
          error: error.message || 'Login failed. Please try again.'
        };
      })
      .finally(() => {
        this.loadingSubject.next(false);
      });
  }

  public logout(): void {
    this.clearLocalStorage();
    this.setUser(null);
  }

  private setUser(user: User | null): void {
    this.userSubject.next(user);
  }

  private clearLocalStorage(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
  }

  public isAuthenticated(): boolean {
    return !!this.userSubject.value;
  }

  get authContextValue(): AuthContextValue {
    return {
      user: this.userSubject.value,
      loading: this.loadingSubject.value,
      login: this.login.bind(this),
      logout: this.logout.bind(this),
      isAuthenticated: !!this.userSubject.value
    };
  }


}