import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$: Observable<any> = this.currentUserSubject.asObservable();

  constructor() {
    this.loadUser();
  }

  /**
   * Cargar usuario
   */
  private loadUser(): void {
    const stored = localStorage.getItem('adminboard_admin');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error al cargar usuario:', error);
      }
    }
  }

  /**
   * Login
   */
  login(email: string, password: string): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        // Simulación de login admin
        if (email === 'admin@adminboard.com' && password === 'admin123') {
          const user = {
            id: '1',
            email: email,
            name: 'Administrador',
            role: 'admin'
          };
          localStorage.setItem('adminboard_admin', JSON.stringify(user));
          this.currentUserSubject.next(user);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 500);
    });
  }

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem('adminboard_admin');
    this.currentUserSubject.next(null);
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  /**
   * Verificar si es admin
   */
  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'admin';
  }
}

