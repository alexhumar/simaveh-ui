import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import type { ErrorStateMatcher } from '@angular/material/core';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { ErroresAlEnviar } from '../lib/formularios';

const formato = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 20 });

/** `1.234,5` -> 1234.5; vacio o incompleto (`-`) -> null. */
export function parsearNumero(texto: string): number | null {
  const limpio = texto.replace(/\./g, '').replace(',', '.');
  if (limpio === '' || limpio === '-' || limpio === '.') return null;
  const n = Number(limpio);
  return Number.isFinite(n) ? n : null;
}

/**
 * Campo numerico con formato argentino: coma decimal y punto de miles (se aplica al salir del campo). Al salir
 * tambien ajusta el valor a `min`/`max`. Se usa con `[formField]` (Signal Forms); el valor es un numero o null.
 */
@Component({
  selector: 'app-number-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatError, MatFormField, MatInput, MatLabel],
  template: `
    <mat-form-field class="ancho-completo">
      <mat-label>{{ label() }}</mat-label>
      <input
        matInput
        type="text"
        [attr.inputmode]="allowDecimal() ? 'decimal' : 'numeric'"
        [required]="required()"
        [errorStateMatcher]="matcher"
        [value]="texto()"
        (input)="alEscribir($any($event.target))"
        (blur)="alSalir()"
      />
      <mat-error>{{ mensaje() }}</mat-error>
    </mat-form-field>
  `,
})
export class NumberInput implements FormValueControl<number | null> {
  private readonly errores = inject(ErroresAlEnviar, { optional: true });

  readonly value = model<number | null>(null);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output<void>();
  readonly label = input('');
  /** Campo obligatorio (lo informa `[formField]` segun la regla `required`): muestra el asterisco. */
  readonly required = input(false);
  readonly allowDecimal = input(true);
  readonly minimo = input<number>();
  readonly maximo = input<number>();

  protected readonly texto = signal('');
  protected readonly mensaje = computed(() => this.errors()[0]?.message);
  protected readonly matcher: ErrorStateMatcher = {
    isErrorState: () => (this.errores?.enviado() ?? true) && this.errors().length > 0,
  };

  constructor() {
    // Valor cambiado desde afuera (valor inicial, ajuste al salir): se muestra con formato.
    effect(() => {
      const value = this.value();
      untracked(() => {
        if (parsearNumero(this.texto()) !== value) this.texto.set(value === null ? '' : formato.format(value));
      });
    });
  }

  protected alEscribir(elemento: HTMLInputElement): void {
    const permitido = this.allowDecimal() ? /[^\d.,-]/g : /[^\d.-]/g;
    let texto = elemento.value.replace(permitido, '').replace(/(?!^)-/g, '');
    if (this.allowDecimal()) texto = texto.replace(/,(?=.*,)/g, '');
    if (texto !== elemento.value) elemento.value = texto;
    this.texto.set(texto);
    this.value.set(parsearNumero(texto));
  }

  protected alSalir(): void {
    let value = this.value();
    const min = this.minimo();
    const max = this.maximo();
    if (value !== null && min !== undefined && value < min) value = min;
    if (value !== null && max !== undefined && value > max) value = max;
    this.value.set(value);
    this.texto.set(value === null ? '' : formato.format(value));
    this.touch.emit();
  }
}
