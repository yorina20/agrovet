import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-stock-dialog',
  template: `
    <div class="dialog-header">
      <h2>⚠ Stock insuficiente</h2>
      <button class="close-btn" mat-icon-button (click)="close()">
        <mat-icon>close</mat-icon>
      </button>
    </div>

    <mat-dialog-content class="dialog-content">
      {{ data.message }}
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-raised-button color="warn" (click)="close()">Cerrar</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 8px;
      border-bottom: 1px solid #e0e0e0;
      h2 {
        margin: 0;
        font-size: 1.2rem;
        color: #d32f2f; /* rojo Material */
        font-weight: 500;
      }
    }
    .close-btn {
      color: #888;
    }
    .close-btn:hover {
      color: #d32f2f;
    }
    .dialog-content {
      margin-top: 10px;
      font-size: 1rem;
      color: #333;
      min-width: 250px;
    }
    mat-dialog-actions {
      margin-top: 15px;
    }
    button[mat-raised-button] {
      min-width: 80px;
    }
  `],
  imports: [MatIcon, MatDialogContent, MatDialogActions]
})
export class StockDialog {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { message: string },
    private dialogRef: MatDialogRef<StockDialog>
  ) {}

  close() {
    this.dialogRef.close();
  }
}
