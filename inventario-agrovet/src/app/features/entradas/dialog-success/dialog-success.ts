import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dialog-success',
  standalone: true,
  template: `
    <h2 mat-dialog-title>¡Registro Exitoso!</h2>

    <mat-dialog-content>
      {{ data.message }}
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button 
        mat-flat-button 
        color="primary" 
        mat-dialog-close
      >
        OK
      </button>
    </mat-dialog-actions>
  `,
  imports: [
    MatDialogModule,
    MatButtonModule,
  ],
})
export class DialogSuccessComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { message: string }) {}
}
