import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { SuccessDialog } from '../success-dialog/success-dialog';

@Component({
  selector: 'app-registro-proveedor',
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
    MatIconModule
  ],
  templateUrl: './registro-proveedor.html',
  styleUrl: './registro-proveedor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistroProveedor {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<RegistroProveedor>,
    private dialog: MatDialog // <-- AGREGADO
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      ruc: ['', Validators.required],
      address: [''],
      phone: [''],
      email: ['']
    });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const proveedor = this.form.value;

    this.dialogRef.close(proveedor);

    this.dialog.open(SuccessDialog, {
      data: { message: 'Proveedor registrado correctamente' }
    });
  }

  cancelar() {
    this.dialogRef.close();
  }
}
