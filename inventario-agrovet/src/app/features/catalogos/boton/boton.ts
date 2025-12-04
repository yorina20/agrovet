import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from "@angular/material/icon";
import { ClusterService } from '../../../core/services/cluster';
import { Grupos } from './grupos/grupos';

@Component({
  selector: 'app-boton',

  templateUrl: './boton.html',
  styleUrl: './boton.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIcon],
})
export class Boton {
    @Output() nuevo = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  
  constructor(
  private dialog: MatDialog,
  private clusterService: ClusterService,

  ){}

    /* ------------ Grupos----------------*/
 abrirRegistroRupos() {
    this.dialog.open(Grupos, {
      width: '450px',
      disableClose: true
    });
  } 


  onNuevo() { this.nuevo.emit(); }
  onGuardar() { this.guardar.emit(); }
  oncancel() { this.cancelar.emit(); }
   
}
