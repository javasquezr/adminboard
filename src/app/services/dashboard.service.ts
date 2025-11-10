import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardStats } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  /**
   * Obtener estadísticas del dashboard
   */
  getDashboardStats(): Observable<DashboardStats> {
    // Mock de datos
    const stats: DashboardStats = {
      totalUsers: 1250,
      activeUsers: 980,
      newUsers: 45,
      totalRevenue: 125000,
      revenueGrowth: 12.5,
      totalOrders: 3420,
      ordersGrowth: 8.3
    };
    return of(stats);
  }

  /**
   * Obtener datos para gráfica de usuarios
   */
  getUserChartData(): Observable<any> {
    return of({
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
      datasets: [{
        label: 'Usuarios',
        data: [120, 190, 300, 500, 800, 1250],
        backgroundColor: 'rgba(63, 81, 181, 0.2)',
        borderColor: 'rgba(63, 81, 181, 1)',
        borderWidth: 2
      }]
    });
  }

  /**
   * Obtener datos para gráfica de ventas
   */
  getSalesChartData(): Observable<any> {
    return of({
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
      datasets: [{
        label: 'Ventas',
        data: [45000, 52000, 68000, 89000, 105000, 125000],
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        borderColor: 'rgba(76, 175, 80, 1)',
        borderWidth: 2
      }]
    });
  }
}

