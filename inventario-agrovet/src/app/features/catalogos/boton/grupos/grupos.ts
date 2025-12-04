import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogRef } from '@angular/material/dialog';
import { Cluster, ClusterService } from '../../../../core/services/cluster';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './grupos.html',
  styleUrls: ['./grupos.scss'],
})
export class Grupos {
  clusterService = inject(ClusterService);
  dialogRef = inject(MatDialogRef<Grupos>);

  cluster: Cluster = {
    code: '',
    name: '',
    description: null,
    unit_base: ''
  };

  loading = false;

  cerrar() {
    this.dialogRef.close();
  }

  guardar() {
    if (!this.cluster.code || !this.cluster.name || !this.cluster.unit_base) {
      alert('Los campos Código, Nombre y Unidad Base son obligatorios.');
      return;
    }

    this.loading = true;
    this.clusterService.crearCluster(this.cluster).subscribe({
      next: (res: Cluster) => {
        alert('Grupo registrado correctamente');
        this.loading = false;
        this.dialogRef.close(res);
      },
      error: (err: any) => {
        console.error(err);
        alert('Error al registrar grupo');
        this.loading = false;
      },
    });
  }

  cancelar() {
    this.dialogRef.close();
  }
}
