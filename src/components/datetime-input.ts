import { ChangeDetectionStrategy, Component, computed, inject, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MAT_DATE_LOCALE, type ErrorStateMatcher } from '@angular/material/core';
import { provideDateFnsAdapter } from '@angular/material-date-fns-adapter';
import { MatDatepicker, MatDatepickerInput, MatDatepickerToggle } from '@angular/material/datepicker';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatTimepicker, MatTimepickerInput, MatTimepickerToggle } from '@angular/material/timepicker';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconX from '@tabler/icons-angular/icons/IconX';
import { formatISO, parseISO, startOfToday } from 'date-fns';
import { es } from 'date-fns/locale';
import { ErroresAlEnviar } from '../lib/formularios';

/**
 * Fecha y hora (dd/MM/yyyy y HH:mm) con el datepicker y el timepicker de Material. El valor es texto ISO 8601 con
 * zona horaria, como lo espera la API (ej. 2026-11-27T19:00:00-03:00), o null. Se usa con `[formField]`.
 * El adapter de fechas (date-fns, en castellano) se provee aca y no en la raiz: solo lo usa este control.
 */
@Component({
  selector: 'app-datetime-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideDateFnsAdapter(), { provide: MAT_DATE_LOCALE, useValue: es }],
  imports: [
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatError,
    MatFormField,
    MatIconButton,
    MatInput,
    MatLabel,
    MatSuffix,
    MatTimepicker,
    MatTimepickerInput,
    MatTimepickerToggle,
    TablerIconComponent,
  ],
  template: `
    <div class="fila">
      <mat-form-field class="fecha">
        <mat-label>{{ label() }}</mat-label>
        <input
          matInput
          [matDatepicker]="calendario"
          [required]="required()"
          [errorStateMatcher]="matcher"
          [value]="fecha()"
          (dateChange)="setFecha($event.value)"
          (blur)="touch.emit()"
          placeholder="dd/mm/aaaa"
        />
        <mat-datepicker-toggle matSuffix [for]="calendario" />
        <mat-datepicker #calendario />
        <mat-error>{{ mensaje() }}</mat-error>
      </mat-form-field>
      <mat-form-field class="hora">
        <mat-label>Hora</mat-label>
        <input
          matInput
          [matTimepicker]="reloj"
          [value]="fecha()"
          (valueChange)="setHora($event)"
          [errorStateMatcher]="matcher"
          (blur)="touch.emit()"
        />
        <mat-timepicker-toggle matSuffix [for]="reloj" />
        <mat-timepicker #reloj />
      </mat-form-field>
      @if (clearable() && value()) {
        <button matIconButton type="button" class="limpiar" aria-label="Borrar fecha" (click)="value.set(null)">
          <tabler-icon [icon]="IconX" [size]="16" aria-hidden="true" />
        </button>
      }
    </div>
  `,
  styles: `
    .fila {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    .fecha {
      flex: 3;
      min-width: 0;
    }
    .hora {
      flex: 2;
      min-width: 0;
    }
    .limpiar {
      margin-top: 4px;
    }
  `,
})
export class DateTimeInput implements FormValueControl<string | null> {
  private readonly errores = inject(ErroresAlEnviar, { optional: true });

  readonly value = model<string | null>(null);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();
  readonly label = input('');
  /** Campo obligatorio (lo informa `[formField]` segun la regla `required`): muestra el asterisco. */
  readonly required = input(false);
  readonly clearable = input(false);

  protected readonly IconX = IconX;
  protected readonly fecha = computed(() => {
    const value = this.value();
    return value ? parseISO(value) : null;
  });
  protected readonly mensaje = computed(() => this.errors()[0]?.message);
  protected readonly matcher: ErrorStateMatcher = {
    isErrorState: () => (this.errores?.enviado() ?? true) && this.errors().length > 0,
  };

  /** Dia elegido: conserva la hora que ya tenia (o 00:00). */
  protected setFecha(dia: Date | null): void {
    if (!dia) {
      this.value.set(null);
      return;
    }
    const actual = this.fecha();
    const nueva = new Date(dia);
    nueva.setHours(actual?.getHours() ?? 0, actual?.getMinutes() ?? 0, 0, 0);
    this.value.set(formatISO(nueva));
  }

  /** Hora elegida: sobre el dia ya elegido (o el de hoy). */
  protected setHora(hora: Date | null): void {
    if (!hora) return;
    const nueva = new Date(this.fecha() ?? startOfToday());
    nueva.setHours(hora.getHours(), hora.getMinutes(), 0, 0);
    this.value.set(formatISO(nueva));
  }
}
