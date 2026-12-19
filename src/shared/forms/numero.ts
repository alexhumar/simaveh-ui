import { Directive, ElementRef, booleanAttribute, inject, input, model, output } from '@angular/core';
import { transformedValue, type FormValueControl } from '@angular/forms/signals';
import { formatearNumero, limpiarNumero, parsearNumero } from '../../lib/numero';

/**
 * Numero con formato argentino (coma decimal y punto de miles) sobre un `matInput`:
 * `<input matInput appNumero entero [formField]="..." />`. El valor del campo es un numero o null.
 * No es `type="number"`: ahi `1.234` se podria guardar como 1,234 sin aviso.
 */
@Directive({
  selector: 'input[appNumero]',
  host: {
    type: 'text',
    '[attr.inputmode]': "entero() ? 'numeric' : 'decimal'",
    '[value]': 'texto()',
    '(input)': 'escribir()',
    '(blur)': 'salir()',
  },
})
export class Numero implements FormValueControl<number | null> {
  private readonly elemento = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  readonly value = model<number | null>(null);
  readonly touch = output<void>();
  readonly entero = input(false, { transform: booleanAttribute });
  /** Para numeros que no son cantidades, como un año. */
  readonly sinMiles = input(false, { transform: booleanAttribute });

  protected readonly texto = transformedValue<number | null, string>(this.value, {
    parse: (texto) => ({ value: parsearNumero(texto) }),
    format: (valor) => formatearNumero(valor, this.sinMiles()),
  });

  protected escribir(): void {
    const elemento = this.elemento;
    const texto = limpiarNumero(elemento.value, this.entero());
    if (texto !== elemento.value) elemento.value = texto;
    this.texto.set(texto);
  }

  /** Al salir se aplica el formato (puntos de miles). */
  protected salir(): void {
    this.texto.set(formatearNumero(this.value(), this.sinMiles()));
    this.touch.emit();
  }
}
