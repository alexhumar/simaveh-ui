import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';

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
  templateUrl: './notificacion.html',
  styleUrl: './notificacion.css',
})
export class NotificacionComponent {
  protected readonly data = inject<Notificacion>(MAT_SNACK_BAR_DATA);
  protected readonly clase = `notificacion ${CLASE_COLOR[this.data.color]}`;
}
