import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { CategoriesService, Category } from '../../../../core/services/categories';
import { SubcategoriesService } from '../../../../core/services/subcategories';
import { SuccessDialog } from '../success-dialog/success-dialog';

@Component({
  selector: 'app-registro-subcategoria',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatDialogContent,
    MatDialogActions,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './registro-subcategoria.html',
  styleUrl: './registro-subcategoria.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistroSubcategoria {

  form!: FormGroup;
  categorias: Category[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<RegistroSubcategoria>,
    private dialog: MatDialog, // <-- AGREGADO
    private categoriesService: CategoriesService,
    private subcategoriesService: SubcategoriesService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      categoryId: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.categoriesService.getCategorias().subscribe({
      next: (res) => (this.categorias = res),
      error: (err) => console.error('Error cargando categorías:', err),
    });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.form.value);

    this.dialog.open(SuccessDialog, {
      data: { message: 'Subcategoría registrada correctamente' },
    });
  }

  cancelar() {
    this.dialogRef.close();
  }
}
