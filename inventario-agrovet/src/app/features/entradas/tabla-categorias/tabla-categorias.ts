import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { CategoriesService, Category } from '../../../core/services/categories';

export type CategoryTable = Category & { seleccionado: boolean };

@Component({
  selector: 'app-tabla-categorias',
  standalone: true,
  templateUrl: './tabla-categorias.html',
  styleUrls: ['./tabla-categorias.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
  ]
})
export class TablaCategorias {

  displayedColumns = ['select', 'id', 'name', 'acciones'];

  dataSource = new MatTableDataSource<CategoryTable>();
  totalItems = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriesService.getCategorias().subscribe({
      next: (res: Category[]) => {
        this.totalItems = res.length;

        const mapped: CategoryTable[] = res.map(cat => ({
          ...cat,
          seleccionado: false
        }));

        this.dataSource = new MatTableDataSource<CategoryTable>(mapped);

        this.dataSource.paginator = this.paginator;
        this.paginator.pageSize = 5;  // Mostrar solo 5 por página

        this.dataSource.sort = this.sort;

        this.dataSource.filterPredicate = (data, filter) =>
          data.name.toLowerCase().includes(filter);
      },
      error: (err) => console.error('Error cargando categorías:', err)
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = value;
  }

  toggleAll(event: any) {
    const checked = event.checked;
    this.dataSource.data.forEach(x => x.seleccionado = checked);
  }

  editarCategoria(cat: CategoryTable) {
    console.log('Editar categoría:', cat);
  }
}
