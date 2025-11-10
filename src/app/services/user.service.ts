import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$: Observable<User[]> = this.usersSubject.asObservable();

  // Mock de usuarios
  private mockUsers: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
      status: 'active',
      createdAt: new Date(Date.now() - 86400000 * 30),
      lastLogin: new Date(Date.now() - 3600000),
      avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'user',
      status: 'active',
      createdAt: new Date(Date.now() - 86400000 * 15),
      lastLogin: new Date(Date.now() - 7200000),
      avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=random'
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'moderator',
      status: 'active',
      createdAt: new Date(Date.now() - 86400000 * 7),
      lastLogin: new Date(Date.now() - 1800000),
      avatar: 'https://ui-avatars.com/api/?name=Bob+Johnson&background=random'
    },
    {
      id: '4',
      name: 'Alice Williams',
      email: 'alice@example.com',
      role: 'user',
      status: 'inactive',
      createdAt: new Date(Date.now() - 86400000 * 60),
      lastLogin: new Date(Date.now() - 86400000 * 10),
      avatar: 'https://ui-avatars.com/api/?name=Alice+Williams&background=random'
    },
    {
      id: '5',
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      role: 'user',
      status: 'suspended',
      createdAt: new Date(Date.now() - 86400000 * 20),
      lastLogin: new Date(Date.now() - 86400000 * 5),
      avatar: 'https://ui-avatars.com/api/?name=Charlie+Brown&background=random'
    }
  ];

  constructor() {
    this.loadUsers();
  }

  /**
   * Cargar usuarios
   */
  private loadUsers(): void {
    const stored = localStorage.getItem('adminboard_users');
    if (stored) {
      try {
        const users = JSON.parse(stored);
        const usersWithDates = users.map((u: any) => ({
          ...u,
          createdAt: new Date(u.createdAt),
          lastLogin: new Date(u.lastLogin)
        }));
        this.usersSubject.next(usersWithDates);
      } catch (error) {
        this.usersSubject.next(this.mockUsers);
      }
    } else {
      this.usersSubject.next(this.mockUsers);
      this.saveUsers(this.mockUsers);
    }
  }

  /**
   * Guardar usuarios
   */
  private saveUsers(users: User[]): void {
    localStorage.setItem('adminboard_users', JSON.stringify(users));
  }

  /**
   * Obtener todos los usuarios
   */
  getUsers(): Observable<User[]> {
    return this.users$;
  }

  /**
   * Obtener usuario por ID
   */
  getUserById(id: string): User | undefined {
    return this.usersSubject.value.find(u => u.id === id);
  }

  /**
   * Crear usuario
   */
  createUser(user: Omit<User, 'id' | 'createdAt' | 'lastLogin'>): User {
    const newUser: User = {
      ...user,
      id: this.generateId(),
      createdAt: new Date(),
      lastLogin: new Date()
    };
    const current = this.usersSubject.value;
    const updated = [...current, newUser];
    this.usersSubject.next(updated);
    this.saveUsers(updated);
    return newUser;
  }

  /**
   * Actualizar usuario
   */
  updateUser(id: string, updates: Partial<User>): User | null {
    const current = this.usersSubject.value;
    const index = current.findIndex(u => u.id === id);
    
    if (index === -1) {
      return null;
    }

    const updated: User = {
      ...current[index],
      ...updates
    };
    
    const newUsers = [...current];
    newUsers[index] = updated;
    this.usersSubject.next(newUsers);
    this.saveUsers(newUsers);
    return updated;
  }

  /**
   * Eliminar usuario
   */
  deleteUser(id: string): boolean {
    const current = this.usersSubject.value;
    const filtered = current.filter(u => u.id !== id);
    this.usersSubject.next(filtered);
    this.saveUsers(filtered);
    return filtered.length < current.length;
  }

  /**
   * Filtrar usuarios
   */
  filterUsers(filters: { role?: string; status?: string; search?: string }): User[] {
    let filtered = [...this.usersSubject.value];

    if (filters.role && filters.role !== 'all') {
      filtered = filtered.filter(u => u.role === filters.role);
    }

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(u => u.status === filters.status);
    }

    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(u =>
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
      );
    }

    return filtered;
  }

  /**
   * Generar ID único
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

