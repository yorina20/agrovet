import { Component, OnInit } from '@angular/core';
import { Kardex, KardexService } from '../../core/services/kardex';
import { CommonModule, DatePipe } from '@angular/common';
import { MatIcon } from "@angular/material/icon";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-reporte',
  templateUrl: './reporte.html',
  styleUrls: ['./reporte.scss'],
  imports: [CommonModule, DatePipe, MatIcon]
})
export class Reporte implements OnInit {

  kardexList: Kardex[] = [];
  loading = false;
  errorMessage = '';

  constructor(private kardexService: KardexService) {}

  ngOnInit(): void {
    this.cargarKardex();
  }

  cargarKardex() {
    this.loading = true;

    this.kardexService.getKardex().subscribe({
      next: (data) => {
        this.kardexList = data.sort((a, b) =>
          (a.created_at || '').localeCompare(b.created_at || '')
        );
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = "Error al cargar kardex";
        console.error(err);
        this.loading = false;
      }
    });
  }

  // EXPORTAR A EXCEL
  exportExcel() {
    const data = this.kardexList.map(k => ({
      ID: k.id,
      Entrada: k.entry_detail_id ?? '—',
      Salida: k.exit_detail_id ?? '—',
      Fecha: k.created_at
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Kardex');

    XLSX.writeFile(wb, 'kardex.xlsx');
  }

  // EXPORTAR A PDF
  exportPDF() {
    const doc = new jsPDF('p', 'mm', 'a4');

    doc.setFontSize(16);
    doc.text('Reporte de Kardex', 14, 15);

    autoTable(doc, {
  margin: { top: 20 },
  head: [['ID', 'Entrada', 'Salida', 'Fecha']],
  body: this.kardexList.map(k => [
    k.id ?? '',
    k.entry_detail_id ?? '—',
    k.exit_detail_id ?? '—',
    k.created_at ?? ''
  ]),
  styles: { fontSize: 10 }
});


    doc.save('kardex.pdf');
  }
}
