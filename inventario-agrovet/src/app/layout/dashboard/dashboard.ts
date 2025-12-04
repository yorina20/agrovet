import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ResumenMetricas } from "./resumen-metricas/resumen-metricas";
import { GraficoEstadistico } from "./grafico-estadistico/grafico-estadistico";
import { GraficoCircular } from "./grafico-circular/grafico-circular";
import { TablaMovimientos } from "./tabla-movimientos/tabla-movimientos";
import { PanelNotificaciones } from "./panel-notificaciones/panel-notificaciones";
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
    imports: [MatCardModule, MatIconModule, ResumenMetricas, GraficoEstadistico, GraficoCircular, TablaMovimientos,
       PanelNotificaciones],
  styleUrls: ['./dashboard.scss']
})
export class Dashboard { 
 
}
