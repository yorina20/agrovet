import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Supplier, SupplierService } from '../../../core/services/supplier';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tabla-proveedor',
  standalone: true,
  templateUrl: './tabla-proveedor.html',
  styleUrls: ['./tabla-proveedor.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule
  ],
})
export class TablaProveedor {
  
  private supplierService = inject(SupplierService);

  displayedColumns: string[] = [
    'select',
    'id',
    'name',
    'ruc',
    'phone',
    'email',
    'acciones'
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  searchValue: string = '';

  constructor() {
    this.cargarSuppliers();
  }

  // 🔹 Cargar proveedores desde el back
  cargarSuppliers() {
    this.supplierService.getSuppliers().subscribe({
      next: (data) => {
        // Agregar propiedad "seleccionado"
        const lista = data.map(p => ({ ...p, seleccionado: false }));
        this.dataSource.data = lista;

        if (this.paginator) this.dataSource.paginator = this.paginator;
        if (this.sort) this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Error cargando proveedores:', err),
    });
  }

  // 🔹 Filtro igual a categorías
  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = value;
  }

  // 🔹 Selección múltiple
  toggleAll(event: any) {
    const checked = event.checked;
    this.dataSource.data = this.dataSource.data.map(item => ({
      ...item,
      seleccionado: checked
    }));
  }

  // 🔹 Eliminar seleccionados igual que categoría / subcategoría
  eliminarSeleccionados() {
    const seleccionados = this.dataSource.data.filter(x => x.seleccionado);

    if (!seleccionados.length) {
      alert('No hay proveedores seleccionados.');
      return;
    }

    const confirmar = confirm('¿Eliminar los proveedores seleccionados?');

    if (!confirmar) return;

    seleccionados.forEach(item => {
      this.supplierService.eliminarSupplier(item.id).subscribe({
        next: () => this.cargarSuppliers(),
        error: (err) => console.error('Error eliminando proveedor:', err),
      });
    });
  }

  // 🔹 Editar
  editar(proveedor: Supplier) {
    console.log("Editar proveedor:", proveedor);
  }
}
