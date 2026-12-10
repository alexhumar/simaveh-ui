import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificacionComponent, type Notificacion } from './notificacion/notificacion';

/** Notificaciones arriba a la derecha que se cierran solas a los 4 segundos. */
@Injectable({ providedIn: 'root' })
export class Notificaciones {
  private readonly snackBar = inject(MatSnackBar);

  show(notificacion: Notificacion): void {
    this.snackBar.openFromComponent(NotificacionComponent, {
      data: notificacion,
      duration: 4000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: 'notificacion',
    });
  }
}
