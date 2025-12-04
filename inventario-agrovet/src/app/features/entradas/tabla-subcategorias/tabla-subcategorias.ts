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
import { SubcategoriesService, Subcategory } from '../../../core/services/subcategories';


// ⭐ TIPO FINAL PARA LA TABLA
export type SubcategoryTable = Subcategory & { seleccionado: boolean };


@Component({
  selector: 'app-tabla-subcategorias',
  templateUrl: './tabla-subcategorias.html',
  styleUrls: ['./tabla-subcategorias.scss'],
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
export class TablaSubcategorias {

  displayedColumns = ['select', 'id', 'name', 'category','edit'];

  // ⬇⬇⬇ AQUI SE ARREGLA EL ERROR DE TIPADO
  dataSource = new MatTableDataSource<SubcategoryTable>();

  totalItems = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private subcategoriesService: SubcategoriesService) {}

  ngOnInit() {
    this.cargarSubcategorias();
  }

  cargarSubcategorias() {
    this.subcategoriesService.getSubcategories().subscribe({
      next: (res: Subcategory[]) => {

        this.totalItems = res.length;

        const mapped: SubcategoryTable[] = res.map(sub => ({
          ...sub,
          seleccionado: false
        }));

        this.dataSource = new MatTableDataSource<SubcategoryTable>(mapped);

        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

        this.dataSource.filterPredicate = (data, filter) =>
          data.name.toLowerCase().includes(filter);
      },
      error: (err) => console.error('Error cargando subcategorías:', err)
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
  editarSubcategoria(sub: SubcategoryTable) {
  // Por ahora solo muestra el objeto en consola
  console.log('Editar subcategoría:', sub);

  // 🚀 Si luego quieres abrir un dialog para editar:
  // this.dialog.open(RegistroSubcategoria, {
  //   width: '450px',
  //   data: sub
  // });
}

}
