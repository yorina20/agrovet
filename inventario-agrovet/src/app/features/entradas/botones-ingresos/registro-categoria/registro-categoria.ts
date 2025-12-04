import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogContent, MatDialogActions, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SuccessDialog } from '../success-dialog/success-dialog';

@Component({
  selector: 'app-registro-categoria',
  standalone: true,
  templateUrl: './registro-categoria.html',
  styleUrls: ['./registro-categoria.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogContent,
    MatDialogActions,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
})
export class RegistroCategoria {

  formCategoria: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<RegistroCategoria>,
    private dialog: MatDialog  
  ) {
    this.formCategoria = this.fb.group({
      name: ['', Validators.required]   // <-- CAMBIADO
    });
  }

  guardar() {
    if (this.formCategoria.valid) {
      const data = this.formCategoria.value;
      
      this.dialogRef.close(data);    
      this.dialog.open(SuccessDialog, {
        width: '350px',
        data: { message: 'La categoría fue registrada correctamente.' }
      });       
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}
