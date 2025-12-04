import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';

import { RegistroCategoria } from './registro-categoria/registro-categoria';
import { RegistroSubcategoria } from './registro-subcategoria/registro-subcategoria';
import { RegistroProveedor } from './registro-proveedor/registro-proveedor';
import { RegistroProducto } from './registro-producto/registro-producto';
import { CategoriesService } from '../../../core/services/categories';
import { SubcategoriesService } from '../../../core/services/subcategories';
import { SupplierService } from '../../../core/services/supplier';
import { RegistroUnit } from './registro-unit/registro-unit';
import { UnitService } from '../../../core/services/unit';


@Component({
  selector: 'app-botones-ingreso',
  imports: [
    MatButtonModule, MatIconModule, MatTooltipModule,
    ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatDatepickerModule,
    MatNativeDateModule, CommonModule
  ],
  templateUrl: './botones-ingresos.html',
  styleUrl: './botones-ingresos.scss'
})
export class BotonesIngreso {

  @Output() nuevo = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  constructor(
  private dialog: MatDialog,
  private categoriesService: CategoriesService,
  private subcategoriesService: SubcategoriesService,  
  private supplierService: SupplierService,
  private unitService: UnitService ,


) {}


  abrirCategoriaRegistro() {
  const dialogRef = this.dialog.open(RegistroCategoria, {
    width: '450px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((data) => {
    if (data) {
      this.guardarCategoria(data); // <-- AHORA SÍ SE GUARDA
    }
  });
}


 guardarCategoria(data: { name: string }) {
  this.categoriesService.createCategoria(data as any).subscribe({
    next: (res) => {
      console.log('Categoría creada correctamente:', res);
    },
    error: (err) => {
      console.error('Error al guardar categoría:', err);
    }
  });
}


  abrirProducto() {
    this.dialog.open(RegistroProducto, {
      width: '450px',
      disableClose: true
    });
  }

  abrirSubcategoriaRegistro() {
  const dialogRef = this.dialog.open(RegistroSubcategoria, {
    width: '450px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((data) => {
    if (data) {
      this.subcategoriesService.createSubcategory(data).subscribe({
        next: (res) => console.log("Subcategoría creada:", res),
        error: (err) => console.error("Error:", err)
      });
    }
  });
}


 abrirProveedor() {
  const dialogRef = this.dialog.open(RegistroProveedor, {
    width: '450px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((data) => {
    if (data) {
      this.supplierService.crearSupplier(data).subscribe({
        next: (res) => console.log("Proveedor creado:", res),
        error: (err) => console.error("Error:", err)
      });
    }
  });
}

abrirRegistroUnit() {
  const dialogRef = this.dialog.open(RegistroUnit, {
    width: '450px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((data) => {
    if (data) {
      this.unitService.createUnidad(data).subscribe({
        next: (res) => console.log("Unidad creada:", res),
        error: (err) => console.error("Error:", err)
      });
    }
  });
}


  onNuevo() { this.nuevo.emit(); }
  onGuardar() { this.guardar.emit(); }
  oncancel() { this.cancelar.emit(); }
}
