import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users-table',
  templateUrl: './users-table.component.html',
  styleUrls: ['./users-table.component.scss']
})
export class UsersTableComponent implements OnInit {
  users$: Observable<User[]>;
  filteredUsers: User[] = [];
  displayedColumns: string[] = ['avatar', 'name', 'email', 'role', 'status', 'createdAt', 'lastLogin', 'actions'];
  
  filterRole: string = 'all';
  filterStatus: string = 'all';
  searchTerm: string = '';

  constructor(private userService: UserService) {
    this.users$ = this.userService.getUsers();
  }

  ngOnInit(): void {
    this.applyFilters();
  }

  /**
   * Aplicar filtros
   */
  applyFilters(): void {
    this.users$.subscribe(users => {
      this.filteredUsers = this.userService.filterUsers({
        role: this.filterRole,
        status: this.filterStatus,
        search: this.searchTerm
      });
    }).unsubscribe();
  }

  /**
   * Eliminar usuario
   */
  deleteUser(id: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      this.userService.deleteUser(id);
      this.applyFilters();
    }
  }

  /**
   * Cambiar estado
   */
  changeStatus(user: User, status: 'active' | 'inactive' | 'suspended'): void {
    this.userService.updateUser(user.id, { status });
    this.applyFilters();
  }

  /**
   * Cambiar rol
   */
  changeRole(user: User, role: 'admin' | 'user' | 'moderator'): void {
    this.userService.updateUser(user.id, { role });
    this.applyFilters();
  }

  /**
   * Obtener clase de estado
   */
  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  /**
   * Obtener clase de rol
   */
  getRoleClass(role: string): string {
    return `role-${role}`;
  }
}

