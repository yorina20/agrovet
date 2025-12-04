import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-resumen-metricas',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './resumen-metricas.html',
  styleUrl: './resumen-metricas.scss'
})
export class ResumenMetricas {
  cards = [
    { key: 'entradas', title: 'Bajo stock', icon: 'inventory_2', value: 125 },
    { key: 'salidas',  title: 'Sin stock',  icon: 'exit_to_app', value: 98 },
    { key: 'productos', title: 'Alto stock', icon: 'sell', value: 65 },
    { key: 'usuarios', title: 'Moviento hoy ', icon: 'people', value: 12 },
  ];
}