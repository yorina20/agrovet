import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

import { CategoriesService, Category } from '../../../../core/services/categories';
import { SubcategoriesService, Subcategory } from '../../../../core/services/subcategories';
import { ProductService } from '../../../../core/services/product';
import { UnitService, Unit } from '../../../../core/services/unit';
import { ClusterService, Cluster } from '../../../../core/services/cluster';
import { SuccessDialog } from '../success-dialog/success-dialog';

@Component({
  selector: 'app-registro-producto',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './registro-producto.html',
  styleUrls: ['./registro-producto.scss'],
})
export class RegistroProducto implements OnInit {

  paso = 1;

  categorias: Category[] = [];
  subcategorias: Subcategory[] = [];
  unidades: Unit[] = [];
  clusters: Cluster[] = [];

  form!: FormGroup;
  imagenPreview: string | null = null;
  private file: File | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<RegistroProducto>,
    private categoriesService: CategoriesService,
    private subcategoriesService: SubcategoriesService,
    private unitService: UnitService,
    private clusterService: ClusterService,
    private productService: ProductService,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
   this.form = this.fb.group({
  name: ['', Validators.required],
  description: [''],
  min_stock: [0, [Validators.required, Validators.min(0)]],
  max_stock: [0, [Validators.required, Validators.min(0)]],
  category_id: [null], // <--- AGREGADO
  subcategory_id: [null, Validators.required],
  unit_id: [null, Validators.required],
  cluster_id: [null, Validators.required],
  image: [null]
});


    this.cargarListas();
  }

  private cargarListas() {
    this.categoriesService.getCategorias().subscribe({
      next: res => this.categorias = res,
      error: err => console.error(err)
    });

    this.unitService.getUnidades().subscribe({
      next: res => this.unidades = res,
      error: err => console.error(err)
    });

    this.clusterService.getClusters().subscribe({
      next: res => this.clusters = res,
      error: err => console.error(err)
    });
  }

  onCategoriaChange(categoryId: number) {
    if (!categoryId) {
      this.subcategorias = [];
      this.form.patchValue({ subcategory_id: null });
      return;
    }

    this.subcategoriesService.getSubcategoriesByCategory(categoryId).subscribe({
      next: res => {
        this.subcategorias = res;
        this.form.patchValue({ subcategory_id: null });
      },
      error: err => console.error(err)
    });
  }

  siguiente() {
    if (this.form.get('name')?.invalid || this.form.get('min_stock')?.invalid || this.form.get('max_stock')?.invalid) return;
    this.paso = 2;
  }

  atras() {
    this.paso = 1;
  }

  onFileChange(event: any) {
    const f = event.target.files?.[0];
    if (!f) return;
    this.file = f;
    const reader = new FileReader();
    reader.onload = () => this.imagenPreview = reader.result as string;
    reader.readAsDataURL(f);
  }

  cerrar() {
    this.dialogRef.close();
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name?.trim();
  if (!name) {
    alert('El nombre del producto es obligatorio');
    return;
  }

    const fd = new FormData();
fd.append('name', this.form.value.name);
fd.append('description', this.form.value.description || '');
fd.append('min_stock', String(this.form.value.min_stock));
fd.append('max_stock', String(this.form.value.max_stock));
fd.append('category_id', String(this.form.value.category_id));
fd.append('subcategory_id', String(this.form.value.subcategory_id));
fd.append('unit_id', String(this.form.value.unit_id));
fd.append('cluster_id', String(this.form.value.cluster_id));


    if (this.file) fd.append('image', this.file);

    this.productService.create(fd).subscribe({
      next: () => {
        this.dialog.open(SuccessDialog, {
          width: '350px',
          data: { message: 'Producto creado correctamente' }
        });
        this.dialogRef.close(true);
      },
      error: err => {
        console.error('Error guardando producto', err);
        this.dialog.open(SuccessDialog, {
          width: '350px',
          data: { message: 'Error al registrar producto. Ver consola para más info.' }
        });
      }
    });
  }
}
