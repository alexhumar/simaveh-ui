import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

/** Avisos breves con el snackbar de Material: de a uno, se cierran solos a los 5 segundos. */
@Injectable({ providedIn: 'root' })
export class Notificaciones {
  private readonly snackBar = inject(MatSnackBar);

  show(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 5000 });
  }
}
