import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialog, MatDialogModule, MatDialogActions, MatDialogContent } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UnitService } from '../../../../core/services/unit';
import { SuccessDialog } from '../success-dialog/success-dialog';

@Component({
  selector: 'app-registro-unit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogActions,
    MatDialogContent
  ],
  templateUrl: './registro-unit.html'
})
export class RegistroUnit {

  form: FormGroup;

  constructor(
    private dialogRef: MatDialogRef<RegistroUnit>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private unitService: UnitService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      abbreviation: ['', Validators.required],
      content_quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  cerrar() {
    this.dialogRef.close(null);
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const unidad = this.form.value;

    this.unitService.createUnidad(unidad).subscribe({
      next: () => {
        // Cierra el diálogo devolviendo los datos
        this.dialogRef.close(unidad);

        // Mensaje de éxito
        this.dialog.open(SuccessDialog, {
          data: { message: 'Unidad registrada correctamente' }
        });
      },
      error: err => {
        console.error(err);
        this.dialog.open(SuccessDialog, {
          data: { message: 'Error al registrar la unidad' }
        });
      }
    });
  }
}
