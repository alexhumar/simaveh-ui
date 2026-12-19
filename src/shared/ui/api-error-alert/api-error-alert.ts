import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { getApiErrorMessages } from '../../../lib/odata';
import { Alert } from '../alert/alert';

/** Error de la API como alerta roja, con un mensaje o una lista de mensajes (`getApiErrorMessages`). */
@Component({
  selector: 'app-api-error-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Alert],
  templateUrl: './api-error-alert.html',
  styleUrl: './api-error-alert.css',
})
export class ApiErrorAlert {
  readonly error = input.required<unknown>();
  readonly title = input('No se pudo completar la operación');
  protected readonly messages = computed(() => getApiErrorMessages(this.error()));
}
