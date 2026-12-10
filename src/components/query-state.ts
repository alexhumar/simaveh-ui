import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { getApiErrorMessages } from '../lib/odata';
import { Alert } from './alert';

/** Indicador de carga centrado. */
@Component({
  selector: 'app-page-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatProgressSpinner],
  template: '<mat-progress-spinner mode="indeterminate" diameter="36" aria-label="Cargando" />',
  styles: `
    :host {
      display: flex;
      justify-content: center;
      padding: 32px 0;
    }
  `,
})
export class PageLoader {}

/** Error de la API como alerta roja, con un mensaje o una lista de mensajes (`getApiErrorMessages`). */
@Component({
  selector: 'app-api-error-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Alert],
  template: `
    <app-alert color="red" [title]="title()">
      @if (messages().length === 1) {
        {{ messages()[0] }}
      } @else {
        <ul>
          @for (m of messages(); track m) {
            <li>{{ m }}</li>
          }
        </ul>
      }
    </app-alert>
  `,
  styles: `
    :host {
      display: block;
    }
    ul {
      margin: 0;
      padding-left: 20px;
    }
  `,
})
export class ApiErrorAlert {
  readonly error = input.required<unknown>();
  readonly title = input('No se pudo completar la operación');
  protected readonly messages = computed(() => getApiErrorMessages(this.error()));
}
