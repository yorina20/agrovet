import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product';
import { CreateEntryDto, EntryService } from '../../../core/services/entry';
import { AuthService } from '../../../core/services/auth/auth.service';
import { SupplierService } from '../../../core/services/supplier';
import { ClusterService, Cluster } from '../../../core/services/cluster';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-formulario-ingreso',
  standalone: true,
  imports: [CommonModule, FormsModule, MatAutocompleteModule, MatFormFieldModule, MatInputModule],
  templateUrl: './formulario-ingreso.html',
  styleUrls: ['./formulario-ingreso.scss']
})
export class FormularioIngreso implements OnInit {

  proveedores: any[] = [];
  productosFiltrados: any[] = [];
  clusters: Cluster[] = [];
  detalles: any[] = [];

  proveedorId: number | null = null;
  usuarioId: number | null = null;
  fechaHoy = new Date().toISOString().substring(0, 10);

  textoBusqueda = '';
  buscando = false;
  total = 0;

  documentNumber = '';
  referralGuide = '';

  private supplierService = inject(SupplierService);
  private productService = inject(ProductService);
  private entryService = inject(EntryService);
  private authService = inject(AuthService);
  private clusterService = inject(ClusterService);

  ngOnInit(): void {
    this.cargarProveedores();
    this.cargarUsuario();
    this.cargarClusters();
  }

  cargarUsuario() {
    const user: any = this.authService.getUserFromToken();
    this.usuarioId = user?.id ?? null;
  }

  cargarProveedores() {
    this.supplierService.getSuppliers().subscribe({
      next: data => this.proveedores = data,
      error: err => console.error(err)
    });
  }

  cargarClusters() {
    this.clusterService.getClusters().subscribe({
      next: data => this.clusters = data,
      error: err => console.error(err)
    });
  }

  filtrarProductos(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim();
    this.textoBusqueda = value;
    if (!value) { this.productosFiltrados = []; return; }
    this.buscando = true;
    this.productService.searchByName(value).subscribe({
      next: data => { this.productosFiltrados = data; this.buscando = false; },
      error: () => { this.productosFiltrados = []; this.buscando = false; }
    });
  }

  seleccionarProducto(prod: any) {
    if (this.detalles.find(d => d.productId === prod.id)) { alert('Producto ya agregado'); return; }
    const item = {
      tempId: crypto.randomUUID(),
      productId: prod.id,
      productName: prod.name,
      clusterId: prod.cluster?.id ?? null,
      clusterCode: prod.cluster?.code ?? '00100',
      quantity: 1,
      unit_price: prod.purchase_price ?? 0,
      purchase_price: null,
      expiration_date: null,
      subtotal: prod.purchase_price ?? 0,
      storage_location: 'principal'
    };
    this.detalles.push(item);
    this.calcularTotal();
    this.textoBusqueda = '';
    this.productosFiltrados = [];
  }

  actualizarSubtotal(item: any) {
    item.subtotal = Number(item.quantity) * Number(item.unit_price);
    this.calcularTotal();
  }

  eliminarDetalle(item: any) {
    this.detalles = this.detalles.filter(d => d.tempId !== item.tempId);
    this.calcularTotal();
  }

  calcularTotal() {
    this.total = this.detalles.reduce((acc, d) => acc + d.subtotal, 0);
  }

  registrarEntrada() {
    if (!this.proveedorId || !this.usuarioId || this.detalles.length === 0) { alert('Faltan datos'); return; }

    const dto: CreateEntryDto = {
      supplierId: this.proveedorId,
      userId: this.usuarioId,
      entryDate: this.fechaHoy,
      documentNumber: this.documentNumber || null,
      referralGuide: this.referralGuide || null,
      details: this.detalles.map(d => ({
        productId: d.productId,
        quantity: d.quantity,
        unit_price: d.unit_price,
        subtotal: d.subtotal,
       storage_location: d.storage_location ? d.storage_location : 'principal'
      }))
    };

    this.entryService.create(dto).subscribe({
      next: () => {
        alert('Entrada registrada correctamente');
        this.detalles = [];
        this.total = 0;
        this.documentNumber = '';
        this.referralGuide = '';
      },
      error: err => {
        console.error(err);
        alert('Error al registrar entrada');
      }
    });
  }
}
