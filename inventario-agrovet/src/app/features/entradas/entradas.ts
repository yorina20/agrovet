import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { TablaIngreso } from './tabla-ingreso/tabla-ingreso';
import { TablaCategorias } from './tabla-categorias/tabla-categorias';
import { TablaSubcategorias } from './tabla-subcategorias/tabla-subcategorias';
import { BotonesIngreso } from './botones-ingresos/botones-ingresos';
import { FormularioIngreso } from './formulario-ingreso/formulario-ingreso';
import { TablaProveedor } from "./tabla-proveedor/tabla-proveedor";
import { TablaMedida } from './tabla-medida/tabla-medida';


@Component({
  selector: 'app-entradas',
  imports: [
    TablaIngreso,
    MatInputModule,
    TablaCategorias,
    TablaSubcategorias,
    BotonesIngreso,
    MatIconModule, MatButtonModule,
    MatFormFieldModule, MatTooltipModule, FormsModule, MatTableModule,
    FormularioIngreso,
    TablaMedida,
    
    TablaProveedor
],
  templateUrl: './entradas.html',
  styleUrl: './entradas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entradas {
  ingresoActual: any = null;
tablaIngreso: any;
onNuevoIngreso() { console.log('Nuevo ingreso'); }
onGuardarIngreso() { console.log('Guardado'); }
onCancelarIngreso() { console.log('Cancelado'); }
onIngresoCreado(ingreso: any) {
    this.ingresoActual = ingreso;
    console.log('Ingreso creado:', ingreso);
  }

}
MatCheckboxModule