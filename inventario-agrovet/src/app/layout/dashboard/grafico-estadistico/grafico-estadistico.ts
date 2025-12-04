import { ChangeDetectionStrategy, Component, ElementRef, OnInit } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { MatCard } from "@angular/material/card";

Chart.register(...registerables);

@Component({
  selector: 'app-grafico-estadistico',
  templateUrl: './grafico-estadistico.html',
  styleUrl: './grafico-estadistico.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCard],
})
export class GraficoEstadistico implements OnInit {
  private chart!: Chart;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.crearGrafico();
  }

  private crearGrafico(): void {
    const canvas = this.el.nativeElement.querySelector('#graficoLineal') as HTMLCanvasElement;
    if (!canvas) return;

    const data: ChartConfiguration['data'] = {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Ventas',
          data: [10, 14, 8, 12, 16, 9, 13],
          borderColor: '#3f51b5',
          backgroundColor: 'rgba(63, 81, 181, 0.2)',
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointBackgroundColor: '#3f51b5',
        },
      ],
    };

    const config: ChartConfiguration = {
      type: 'line',
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true },
        },
      },
    };

    this.chart = new Chart(canvas, config);
  }
}
