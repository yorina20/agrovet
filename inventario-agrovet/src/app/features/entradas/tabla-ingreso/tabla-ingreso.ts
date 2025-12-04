import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { EntryDetailService } from "../../../core/services/entrydetail"; 
import { SelectionModel } from '@angular/cdk/collections';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-tabla-ingreso',
  templateUrl: './tabla-ingreso.html',
  styleUrls: ['./tabla-ingreso.scss'],
  imports: [ CommonModule, FormsModule, ReactiveFormsModule, 
    MatFormFieldModule, MatInputModule, MatSelectModule, 
    MatOptionModule, MatButtonModule, MatIconModule, MatTableModule, 
    MatPaginatorModule, MatSortModule, MatCheckboxModule ]
  
})
export class TablaIngreso implements OnInit {
  displayedColumns: string[] = [
    'select', 'id', 'imagen', 'nombre', 'descripcion', 'presentacion',
    'cantidad', 'precio', 'lote', 'fechaV', 'fechaIngreso', 'proveedor',
    'categoria', 'subcategoria','ubicacion', 'stockActual', 'acciones'
  ];

  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);
  listaCategorias: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private entryDetailApi: EntryDetailService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.entryDetailApi.getEntryDetails().subscribe({
      next: (res: any[]) => {
        const rows = res.map(r => {
          const cat = r.product?.subcategory?.category?.name;
          if (cat && !this.listaCategorias.includes(cat)) this.listaCategorias.push(cat);

           return {
          id: r.id,
          entry: r.entry ?? null,
          product: r.product ?? null,
          quantity: r.quantity,
          unit_price: r.unit_price,
          subtotal: r.subtotal,
          batches: r.batches ?? [],
          unitPresentation: r.product?.unit ?? null,    // Presentación
          stockActual: r.stockActual ?? 0,             // Stock actual calculado desde batch
          storage_location: r.storage_location ?? '—', // Ubicación
          seleccionado: false
        };
      });

        this.dataSource.data = rows;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Error cargando entrydetails:', err)
    });
  }

  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  filtrarCategoria(cat: string) {
    if (!cat) { this.loadData(); return; }
    this.dataSource.data = this.dataSource.data.filter(d => d.product?.subcategory?.category?.name === cat);
  }

  eliminarSeleccionados() {
    const seleccionados = this.dataSource.data.filter(d => d.seleccionado);
    console.log('Eliminar seleccionados', seleccionados);
  }

  editar(row: any) {
    console.log('Editar', row);
  }

  isAllSelected() {
    const numSelected = this.dataSource.data.filter(d => d.seleccionado).length;
    return numSelected === this.dataSource.data.length && this.dataSource.data.length > 0;
  }
  isPartialSelected() {
    const numSelected = this.dataSource.data.filter(d => d.seleccionado).length;
    return numSelected > 0 && numSelected < this.dataSource.data.length;
  }
  toggleAll() {
    const sel = !this.isAllSelected();
    this.dataSource.data.forEach(d => d.seleccionado = sel);
  }
}
