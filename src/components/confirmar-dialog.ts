import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ApiErrorAlert } from './query-state';

export interface ConfirmarDialogData {
  titulo: string;
  /** Texto antes y despues del nombre destacado (en negrita). */
  antes: string;
  destacado: string;
  despues: string;
  /** Texto del boton de confirmacion (rojo). */
  confirmar: string;
  /** Titulo del error, si falla la accion. */
  tituloError?: string;
  /** Accion a confirmar. Si se resuelve, el dialogo se cierra con `true`; si falla, muestra el error. */
  accion: () => Promise<unknown>;
}

/** Confirmacion de una accion destructiva (eliminar), con su error y su estado de carga adentro. */
@Component({
  selector: 'app-confirmar-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, MatDialogActions, MatDialogContent, MatDialogTitle, MatProgressSpinner, ApiErrorAlert],
  template: `
    <h2 mat-dialog-title>{{ data.titulo }}</h2>
    <mat-dialog-content class="stack">
      <p>
        {{ data.antes }}<b>{{ data.destacado }}</b
        >{{ data.despues }}
      </p>
      @if (error() !== null) {
        <app-api-error-alert [error]="error()" [title]="data.tituloError ?? 'No se pudo completar la operación'" />
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton="outlined" type="button" (click)="ref.close(false)">Cancelar</button>
      <button matButton="filled" class="boton-peligro" type="button" [disabled]="pendiente()" (click)="confirmar()">
        @if (pendiente()) {
          <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
        }
        {{ data.confirmar }}
      </button>
    </mat-dialog-actions>
  `,
  styles: `
    p {
      margin: 0;
    }
  `,
})
export class ConfirmarDialog {
  protected readonly data = inject<ConfirmarDialogData>(MAT_DIALOG_DATA);
  protected readonly ref = inject<MatDialogRef<ConfirmarDialog, boolean>>(MatDialogRef);
  protected readonly pendiente = signal(false);
  protected readonly error = signal<unknown>(null);

  protected async confirmar(): Promise<void> {
    this.pendiente.set(true);
    this.error.set(null);
    try {
      await this.data.accion();
      this.ref.close(true);
    } catch (e) {
      this.error.set(e);
    } finally {
      this.pendiente.set(false);
    }
  }
}
