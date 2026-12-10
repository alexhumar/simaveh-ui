import { ChangeDetectionStrategy, Component, Injectable, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBar } from '@angular/material/snack-bar';

export type ColorNotificacion = 'green' | 'yellow' | 'red';

export interface Notificacion {
  color: ColorNotificacion;
  title?: string;
  message: string;
}

const CLASE_COLOR: Record<ColorNotificacion, string> = { green: 'verde', yellow: 'amarillo', red: 'rojo' };

/** Contenido de la notificacion: franja de color, titulo opcional y mensaje. */
@Component({
  selector: 'app-notificacion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="notificacion" [class]="clase" role="status">
      @if (data.title) {
        <strong>{{ data.title }}</strong>
      }
      <span>{{ data.message }}</span>
    </div>
  `,
  styles: `
    .notificacion {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-left: 12px;
      border-left: 4px solid var(--color);
      font-size: 0.875rem;
    }
    .verde {
      --color: var(--estado-verde);
    }
    .amarillo {
      --color: var(--estado-amarillo);
    }
    .rojo {
      --color: var(--estado-rojo);
    }
  `,
})
export class NotificacionComponent {
  protected readonly data = inject<Notificacion>(MAT_SNACK_BAR_DATA);
  protected readonly clase = `notificacion ${CLASE_COLOR[this.data.color]}`;
}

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
