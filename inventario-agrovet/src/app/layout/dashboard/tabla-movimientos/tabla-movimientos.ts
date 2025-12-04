import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';

// Define tipo para movimiento
interface Movimiento {
  fecha: string;
  producto: string;
  cantidad: number;
  tipo: string; // "entrada" o "salida"
  usuario: string;
}

@Component({
  selector: 'app-tabla-movimientos',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  template: `
    <div class="tabla-container">
      <h3>Movimientos Recientes</h3>
      <table mat-table [dataSource]="movimientos" class="mat-elevation-z2">

        <!-- Fecha -->
        <ng-container matColumnDef="fecha">
          <th mat-header-cell *matHeaderCellDef> Fecha </th>
          <td mat-cell *matCellDef="let m"> {{ m.fecha }} </td>
        </ng-container>

        <!-- Producto -->
        <ng-container matColumnDef="producto">
          <th mat-header-cell *matHeaderCellDef> Producto </th>
          <td mat-cell *matCellDef="let m"> {{ m.producto }} </td>
        </ng-container>

        <!-- Cantidad -->
        <ng-container matColumnDef="cantidad">
          <th mat-header-cell *matHeaderCellDef> Cantidad </th>
          <td mat-cell *matCellDef="let m"> {{ m.cantidad }} </td>
        </ng-container>

        <!-- Tipo -->
        <ng-container matColumnDef="tipo">
          <th mat-header-cell *matHeaderCellDef> Tipo </th>
          <td mat-cell *matCellDef="let m"> {{ m.tipo }} </td>
        </ng-container>

        <!-- Usuario -->
        <ng-container matColumnDef="usuario">
          <th mat-header-cell *matHeaderCellDef> Usuario </th>
          <td mat-cell *matCellDef="let m"> {{ m.usuario }} </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `,
  styles: [`
    .tabla-container {
      background: white;
      padding: 1rem;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }
    table {
      width: 100%;
    }
    th.mat-header-cell {
      font-weight: bold;
      background-color: #f2ce63;
      color: white;
    }
    td.mat-cell {
      color: #333;
    }
  `]
})
export class TablaMovimientos {
  displayedColumns: string[] = ['fecha', 'producto', 'cantidad', 'tipo', 'usuario'];
  movimientos: Movimiento[] = [
    { fecha: '2025-10-08', producto: 'Producto A', cantidad: 5, tipo: 'Entrada', usuario: 'Admin' },
    { fecha: '2025-10-09', producto: 'Producto B', cantidad: 3, tipo: 'Salida', usuario: 'Almacenero' },
    // … más datos de prueba
  ];
}
