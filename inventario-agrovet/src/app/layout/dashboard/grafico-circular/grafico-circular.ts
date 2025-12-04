import { ChangeDetectionStrategy, Component, ElementRef, OnInit } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { MatCard } from "@angular/material/card";

Chart.register(...registerables);

@Component({
  selector: 'app-grafico-circular',
  templateUrl: './grafico-circular.html',
  styleUrl: './grafico-circular.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCard],
})
export class GraficoCircular implements OnInit {
  private chart!: Chart;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.crearGraficoCircular();
  }

  private crearGraficoCircular(): void {
    const canvas = this.el.nativeElement.querySelector('#graficoCircular') as HTMLCanvasElement;
    if (!canvas) return;

    const data: ChartConfiguration['data'] = {
      labels: ['Entradas', 'Salidas', 'Stock'],
      datasets: [
        {
          data: [320, 180, 240],
          backgroundColor: ['#3f51b5', '#f44336', '#4caf50'],
          hoverOffset: 10,
        },
      ],
    };

    const config: ChartConfiguration = {
      type: 'pie',
      data,
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 13 } },
          },
          tooltip: { enabled: true },
        },
      },
    };

    this.chart = new Chart(canvas, config);
  }
}
