import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: false,
  template: `
    <div class="dialog-container">
      <div class="dialog-icon">
        <mat-icon color="warn">delete_forever</mat-icon>
      </div>
      <h2 mat-dialog-title>{{ data.title }}</h2>
      <mat-dialog-content>
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button id="dialog-cancel" (click)="dialogRef.close(false)">
          {{ data.cancelLabel || 'Annuler' }}
        </button>
        <button mat-raised-button color="warn" id="dialog-confirm" (click)="dialogRef.close(true)">
          <mat-icon>delete</mat-icon>
          {{ data.confirmLabel || 'Supprimer' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container { padding: 0.5rem 0.5rem 0; text-align: center; min-width: 320px; }
    .dialog-icon { margin: 1rem 0 0.5rem; }
    .dialog-icon mat-icon { font-size: 3rem; width: 3rem; height: 3rem; }
    h2 { margin: 0 0 0.5rem; font-size: 1.3rem; font-weight: 700; }
    p { color: rgba(0,0,0,0.6); margin: 0; }
    mat-dialog-actions { padding: 1rem 0 0.5rem; gap: 0.5rem; }
  `],
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}
}
