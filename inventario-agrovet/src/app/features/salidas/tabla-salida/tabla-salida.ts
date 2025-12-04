import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { Exit, ExitService } from '../../../core/services/exit';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-tabla-salida',
  templateUrl: './tabla-salida.html',
  styleUrls: ['./tabla-salida.scss'],
   imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ]
})
export class TablaSalida implements OnInit {

  displayedColumns: string[] = ['id', 'user', 'date', 'reason', 'acciones'];
  dataSource = new MatTableDataSource<Exit>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private exitService: ExitService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarSalidas();
  }

  cargarSalidas(): void {
    this.exitService.getExits().subscribe({
      next: (data) => {
        console.log("Salidas cargadas:", data); // DEBUG
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error("Error al cargar salidas:", err)
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }

  verDetalles(exit: Exit): void {
    console.log("Ver detalles de salida:", exit);
    // 👉 Aquí debes abrir tu diálogo o navegar a detalles
  }

  eliminarSalida(id: number | undefined): void {
    if (!id) return;

    if (confirm("¿Seguro que deseas eliminar esta salida?")) {
      this.exitService.eliminarExit(id).subscribe({
        next: () => this.cargarSalidas(),
        error: (err) => console.error("Error eliminando salida:", err)
      });
    }
  }
}
