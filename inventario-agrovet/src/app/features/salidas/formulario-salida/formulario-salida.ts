import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ExitService, ExitPayload } from '../../../core/services/exit';
import { ExitDetail, ExitDetailService,  } from '../../../core/services/exitdetail';
import { AuthService } from '../../../core/services/auth/auth.service';
import { map, Observable, startWith, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { StockDialog } from '../stock-dialog/stock-dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

interface ProductWithPresentations {
  id: number;
  name: string;
  presentations: {
    id: number;
    name: string;
    display_stock: number;
    conversion_factor: number;
  }[];
}

@Component({
  selector: 'formulario-salida',
  templateUrl: './formulario-salida.html',
  styleUrls: ['./formulario-salida.scss'],
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatIconModule,
    MatAutocompleteModule 
  ],
  standalone: true
})
export class FormularioSalida implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private exitService = inject(ExitService);
  private exitDetailService = inject(ExitDetailService);
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);

  private subs: Subscription[] = [];

  salidaForm: FormGroup = this.fb.group({
    userId: [{ value: 0, disabled: true }, Validators.required],
    date: [new Date().toISOString().substring(0, 10), Validators.required],
    reason: ['', Validators.required],
    details: this.fb.array([])
  });

  tiposSalida = ['VENTA', 'DEVOLUCION', 'CONSUMO', 'AJUSTE'];
  usuarioActual: any = null;

  // Productos y presentaciones
  productsCache: ProductWithPresentations[] = [];
  filteredProducts: Observable<ProductWithPresentations[]>[] = [];
  presentationsList: ProductWithPresentations['presentations'][] = [];

  ngOnInit(): void {
    this.usuarioActual = this.authService.getUser();
    if (this.usuarioActual?.id) {
      this.salidaForm.patchValue({ userId: this.usuarioActual.id });
    }

    // Traer productos con stock
    const sub = this.exitDetailService.getProductsWithStock().subscribe({
      next: (prods) => this.productsCache = prods || [],
      error: () => this.productsCache = []
    });
    this.subs.push(sub);

    if (this.details.length === 0) this.addDetail();
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  get details(): FormArray {
    return this.salidaForm.get('details') as FormArray;
  }

  private createDetailGroup() {
  return this.fb.group({
    productId: [null, Validators.required],
    productName: [''], 
    unitPresentationId: [null, Validators.required],
    quantity: [1, [Validators.required, Validators.min(0.000001)]],
    unit_price: [0, Validators.required],
    subtotal: [{ value: 0, disabled: true }],
    stock: [0],
    purchase_price: [0]
  });
}


addDetail() {
  const index = this.details.length;
  this.details.push(this.createDetailGroup());
  this.presentationsList.push([]); 

  this.filteredProducts[index] = this.details.at(index).get('productName')!.valueChanges.pipe(
    startWith(''),
    map(value => {
      const name = typeof value === 'string' ? value : value?.name ?? '';
      return this.productsCache.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
    })
  );
}
  removeDetail(index: number) {
    if (this.details.length <= 1) {
      this.details.at(0).reset({
        productId: null,
        productName: '',
        unitPresentationId: null,
        quantity: 1,
        unit_price: 0,
        subtotal: 0,
        stock: 0,
        purchase_price: 0
      });
      this.presentationsList[0] = [];
      return;
    }
    this.details.removeAt(index);
    this.filteredProducts.splice(index, 1);
    this.presentationsList.splice(index, 1);
  }

  displayProduct(product: ProductWithPresentations | string | null): string {
    if (!product) return '';
    return typeof product === 'string' ? product : product.name;
  }

  selectProduct(event: any, index: number) {
  const product = event.option.value;
  const detail = this.details.at(index);

  detail.patchValue({
    productId: product.id,
    productName: product.name,   
    unitPresentationId: null,
    quantity: 1,
    unit_price: 0,
    subtotal: 0,
    stock: 0,
    purchase_price: 0
  });

  // Guardar presentaciones para usar en el onPresentationChange
  this.presentationsList[index] = product.presentations ?? [];
}


  onPresentationChange(event: any, index: number) {
    const presId = event.value;
    const pres = this.presentationsList[index]?.find(p => p.id === presId);
    const detail = this.details.at(index);

    if (!pres) {
      detail.patchValue({ stock: 0, unit_price: 0, quantity: 1, subtotal: 0 });
      return;
    }

    detail.patchValue({
      unitPresentationId: pres.id,
      stock: pres.display_stock ?? 0,
      quantity: 1,
      unit_price: 0,
      subtotal: 0
    });

    if ((pres.display_stock ?? 0) <= 0) {
      this.dialog.open(StockDialog, { data: { message: 'No hay stock disponible para esta presentación.' } });
    }
  }

  calculateSubtotal(index: number) {
    const detail = this.details.at(index);
    let cantidad = Number(detail.get('quantity')!.value || 0);
    const precio = Number(detail.get('unit_price')!.value || 0);
    const stock = Number(detail.get('stock')!.value || 0);

    if (cantidad > stock) {
      cantidad = stock;
      detail.patchValue({ quantity: cantidad });
      this.dialog.open(StockDialog, { data: { message: `Solo hay ${stock} unidades disponibles.` } });
    }

    detail.patchValue({ subtotal: cantidad * precio }, { emitEvent: false });
  }

  submit() {
    if (this.salidaForm.invalid) {
      this.dialog.open(StockDialog, { data: { message: 'Complete los campos requeridos.' } });
      return;
    }

    const raw = this.salidaForm.getRawValue();
    const detailsArray = raw.details as any[];

    if (!detailsArray || detailsArray.length === 0) {
      this.dialog.open(StockDialog, { data: { message: 'Agrega al menos un producto.' } });
      return;
    }

    for (let i = 0; i < detailsArray.length; i++) {
      const d = detailsArray[i];
      if (!d.productId) {
        this.dialog.open(StockDialog, { data: { message: `Selecciona un producto en la línea ${i + 1}` } });
        return;
      }
      if (!d.unitPresentationId) {
        this.dialog.open(StockDialog, { data: { message: `Selecciona una presentación en la línea ${i + 1}` } });
        return;
      }
      if (d.quantity <= 0 || d.quantity > d.stock) {
        this.dialog.open(StockDialog, { data: { message: `Stock insuficiente para ${d.productName}. Disponible: ${d.stock}` } });
        return;
      }
    }

    const exitData: ExitPayload = {
      userId: this.usuarioActual.id,
      date: raw.date,
      reason: raw.reason
    };

    this.exitService.crearExit(exitData).subscribe({
      next: exitCreated => {
        if (!exitCreated?.id) {
          this.dialog.open(StockDialog, { data: { message: 'No se recibió ID de la salida creada' } });
          return;
        }

        const detailsPayload: ExitDetail[] = detailsArray.map(d => ({
          exitId: exitCreated.id!,
          productId: d.productId,
          quantity: d.quantity,
          unit_price: d.unit_price,
          subtotal: d.subtotal,
          purchase_price: d.purchase_price ?? 0
        }));

       this.exitDetailService.crearExitDetails(exitCreated.id, detailsPayload).subscribe({
  next: _res => {
    this.dialog.open(StockDialog, { data: { message: 'Salida registrada correctamente.' } });
    // Reiniciar formulario
    this.salidaForm.reset({ 
      userId: this.usuarioActual.id, 
      date: new Date().toISOString().substring(0, 10), 
      reason: '', 
      details: [] 
    });
    this.details.clear();
    this.addDetail(); 
  },
  error: err => this.dialog.open(StockDialog, { data: { message: 'Error al crear detalles de salida: ' + (err.error?.message ?? err.message) } })
});


      },
      error: err => this.dialog.open(StockDialog, { data: { message: 'Error al crear salida: ' + (err.error?.message ?? err.message) } })
    });
  }
}
