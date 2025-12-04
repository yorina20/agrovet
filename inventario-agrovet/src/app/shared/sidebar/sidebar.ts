import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ]
})
export class Sidebar implements OnInit {

  isCollapsed = false;
  menuItems: { label: string; icon: string; route: string }[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit() {
  const rol = this.auth.getUserRole(); // ya normalizado en AUTH (ej. 'ADMINISTRADOR' o 'ALMACENERO')

  if (rol.includes('ADMIN')) {
    this.menuItems = [
      { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
      { label: 'Registrar ingreso', icon: 'assignment_turned_in', route: '/entradas' },
      { label: 'Registrar salida', icon: 'assignment_return', route: '/salidas' },
      { label: 'Catalogos', icon: 'assignment_return', route: '/catalogos' },
      { label: 'Precios', icon: 'price_change', route: '/precios' },
      { label: 'Kardex', icon: 'analytics', route: '/kardex' },
      { label: 'Usuarios', icon: 'person', route: '/usuarios' },
    ];
  } else if (rol.includes('ALMACEN')) {
    this.menuItems = [
      { label: 'Registrar ingreso', icon: 'assignment_turned_in', route: '/entradas' },
      { label: 'Registrar salida', icon: 'assignment_return', route: '/salidas' },
      { label: 'Precios', icon: 'price_change', route: '/precios' },
    ];
  } else {
    this.menuItems = [];
  }
}

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
