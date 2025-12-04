import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ClusterService, Cluster } from '../../../core/services/cluster';

@Component({
  selector: 'app-tabla-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule],
  templateUrl: './tablaba-grupos.html',
  styleUrls: ['./tablaba-grupos.scss'],
})
export class TablaGrupos implements OnInit {

  grupos: Cluster[] = [];
  private clusterService = inject(ClusterService);

  displayedColumns: string[] = ['id', 'name', 'acciones'];

  ngOnInit(): void {
    this.cargarGrupos();
  }

  cargarGrupos() {
    this.clusterService.getClusters().subscribe({
      next: (data) => this.grupos = data,
      error: (err) => console.error(err)
    });
  }

  editarGrupo(grupo: Cluster) {
    alert(`Editar grupo: ${grupo.name}`);
    // Aquí podrías abrir un diálogo para editar
  }
}
