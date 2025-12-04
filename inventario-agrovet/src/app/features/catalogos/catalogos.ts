import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';

import { Boton } from './boton/boton';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { TablaGrupos } from "./tablaba-grupos/tablaba-grupos";


@Component({
  selector: 'app-catalogos',
  imports: [Boton, TablaGrupos],
  templateUrl: './catalogos.html',
  styleUrl: './catalogos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalogos {
 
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