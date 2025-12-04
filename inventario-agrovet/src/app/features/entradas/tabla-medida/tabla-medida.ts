import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Unit, UnitService } from '../../../core/services/unit';

@Component({
  selector: 'tabla-medida',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './tabla-medida.html',
  styleUrls: ['./tabla-medida.scss']
})
export class TablaMedida {

  private unitService = inject(UnitService);

  displayedColumns: string[] = ['select', 'id', 'name', 'abbreviation', 'acciones'];

  dataSource = new MatTableDataSource<Unit>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor() {
    this.cargarUnidades();
  }

  cargarUnidades() {
    this.unitService.getUnidades().subscribe({
      next: (data) => {
        data.forEach(u => (u as any).seleccionado = false);
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => console.error('Error cargando unidades:', err)
    });
  }

  applyFilter(event: any) {
    const valor = event.target.value.trim().toLowerCase();
    this.dataSource.filter = valor;
  }

  toggleAll(event: any) {
    const checked = event.checked;
    this.dataSource.data.forEach(u => (u as any).seleccionado = checked);
  }

  editarMedida(unit: Unit) {
    console.log('Editar medida:', unit);
  }

  eliminarSeleccionados() {
    const ids = this.dataSource.data
      .filter(u => (u as any).seleccionado)
      .map(u => u.id);

    console.log('Eliminar unidades:', ids);
  }
}
