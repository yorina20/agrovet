import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TablaSalida } from './tabla-salida/tabla-salida';
import { FormularioSalida } from "./formulario-salida/formulario-salida";

@Component({
  selector: 'app-salidas',
  imports: [TablaSalida, FormularioSalida],
  templateUrl: './salidas.html',
  styleUrl: './salidas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Salidas{ }
