import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, model, signal, untracked } from '@angular/core';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatIconButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import type { ErrorStateMatcher } from '@angular/material/core';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconX from '@tabler/icons-angular/icons/IconX';
import type { EntitySet } from '../../api/generated/entities';
import { ENTITIES, defaultSortOf, displayEntity, displayFieldsOf, keyOf, searchFilter } from '../../entities/registry';
import type { EntityKey } from '../../entities/types';
import { debounced } from '../../lib/debounce';
import { injectEntityList } from './entity-queries';

export interface EntityRef {
  set: EntitySet;
  key: EntityKey;
  label: string;
}

/**
 * Selector con busqueda remota sobre uno o varios entity sets (mas de uno para tipos abstractos, ej. Persona ->
 * Reparadores | Usuarios: primero se elige el set). El valor (`[(value)]`) es la entidad elegida o null.
 */
@Component({
  selector: 'app-entity-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatAutocomplete,
    MatAutocompleteTrigger,
    MatButtonToggle,
    MatButtonToggleGroup,
    MatError,
    MatFormField,
    MatIconButton,
    MatInput,
    MatLabel,
    MatOption,
    MatSuffix,
    NgTemplateOutlet,
    TablerIconComponent,
  ],
  template: `
    <ng-template #campo>
      <mat-form-field class="campo">
        @if (label() && sets().length === 1) {
          <mat-label>{{ label() }}</mat-label>
        }
        <input
          matInput
          type="text"
          [placeholder]="placeholder() ?? 'Buscar...'"
          [required]="!!withAsterisk() && sets().length === 1"
          [matAutocomplete]="auto"
          [errorStateMatcher]="matcher"
          [value]="texto()"
          (input)="texto.set($any($event.target).value)"
          [attr.aria-label]="label() || placeholder() || 'Buscar'"
        />
        @if (clearable() && value()) {
          <button matIconButton matSuffix type="button" aria-label="Quitar selección" (click)="limpiar()">
            <tabler-icon [icon]="IconX" [size]="16" aria-hidden="true" />
          </button>
        }
        <mat-autocomplete #auto (optionSelected)="elegir($event.option.value)" (closed)="restaurarTexto()">
          @for (o of opciones(); track o.value) {
            <mat-option [value]="o.value">{{ o.label }}</mat-option>
          } @empty {
            <mat-option disabled>{{ lista.isFetching() ? 'Buscando...' : 'Sin resultados' }}</mat-option>
          }
        </mat-autocomplete>
        @if (error()) {
          <mat-error>{{ error() }}</mat-error>
        }
      </mat-form-field>
    </ng-template>

    @if (sets().length === 1) {
      <ng-container [ngTemplateOutlet]="campo" />
    } @else {
      @if (label()) {
        <div class="etiqueta">
          {{ label() }}
          @if (withAsterisk()) {
            <span class="asterisco"> *</span>
          }
        </div>
      }
      <div class="fila">
        <mat-button-toggle-group
          hideSingleSelectionIndicator
          [value]="set()"
          (change)="cambiarSet($event.value)"
          [attr.aria-label]="'Tipo de ' + (label() || 'entidad')"
        >
          @for (s of sets(); track s) {
            <mat-button-toggle [value]="s">{{ singular(s) }}</mat-button-toggle>
          }
        </mat-button-toggle-group>
        <ng-container [ngTemplateOutlet]="campo" />
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .campo {
      width: 100%;
    }
    .etiqueta {
      font-size: 0.875rem;
      font-weight: 500;
      margin-bottom: 4px;
    }
    .asterisco {
      color: var(--mat-sys-error);
    }
    .fila {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    .fila .campo {
      flex: 1;
    }
    mat-button-toggle-group {
      flex-shrink: 0;
      --mat-button-toggle-height: 36px;
      margin-top: 10px;
    }
  `,
})
export class EntitySelect {
  readonly sets = input.required<EntitySet[]>();
  readonly value = model<EntityRef | null>(null);
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly clearable = input(false);
  readonly error = input<string>();
  /** Muestra la marca de campo obligatorio. */
  readonly withAsterisk = input(false);
  /** Claves a excluir de las opciones (ej. elementos ya agregados a una coleccion). */
  readonly excludeKeys = input<EntityKey[]>([]);

  protected readonly IconX = IconX;
  protected readonly matcher: ErrorStateMatcher = { isErrorState: () => !!this.error() };

  /** Set elegido con los botones; mientras no se elige, el del valor o el primero. */
  private readonly setElegido = signal<EntitySet | null>(null);
  protected readonly set = computed(() => this.setElegido() ?? this.value()?.set ?? this.sets()[0]!);
  private readonly definition = computed(() => ENTITIES[this.set()]);

  /** Texto del input: el label de la opcion elegida, o lo que se esta escribiendo. */
  protected readonly texto = signal('');
  private readonly textoAplicado = debounced(this.texto, 300);

  protected readonly lista = injectEntityList(this.set, () => {
    const definition = this.definition();
    const display = displayFieldsOf(definition.type, definition.fields).filter((n) =>
      definition.fields.some((f) => f.name === n),
    );
    const value = this.value();
    // Mientras el texto coincide con la opcion elegida no se filtra (el input muestra su label).
    const term = value && this.textoAplicado() === value.label ? '' : this.textoAplicado();
    return {
      $top: 20,
      $filter: searchFilter(definition, term),
      $orderby: [defaultSortOf(definition)],
      $select: [...new Set([definition.key.name, ...display])],
    };
  });

  protected readonly opciones = computed(() => {
    const definition = this.definition();
    const exclude = new Set(this.excludeKeys().map(String));
    const opciones = (this.lista.data()?.value ?? [])
      .filter((e) => !exclude.has(String(keyOf(definition, e))))
      .map((e) => ({ value: String(keyOf(definition, e)), label: displayEntity(e, definition.type) }));
    const value = this.value();
    if (value && value.set === this.set() && !opciones.some((o) => o.value === String(value.key))) {
      opciones.unshift({ value: String(value.key), label: value.label });
    }
    return opciones;
  });

  constructor() {
    // El valor cambio (elegido, limpiado o asignado desde afuera): el input muestra su label.
    effect(() => {
      const label = this.value()?.label ?? '';
      untracked(() => this.texto.set(label));
    });
  }

  protected singular(set: EntitySet): string {
    return ENTITIES[set].singular;
  }

  protected elegir(seleccion: string): void {
    const definition = this.definition();
    const key: EntityKey = definition.key.kind === 'number' ? Number(seleccion) : seleccion;
    const label = this.opciones().find((o) => o.value === seleccion)?.label ?? seleccion;
    this.value.set({ set: this.set(), key, label });
    this.texto.set(label);
  }

  protected limpiar(): void {
    this.value.set(null);
    this.texto.set('');
  }

  /** Al cerrar las opciones sin elegir, el input vuelve a mostrar la opcion elegida (o queda vacio). */
  protected restaurarTexto(): void {
    this.texto.set(this.value()?.label ?? '');
  }

  protected cambiarSet(set: EntitySet): void {
    this.setElegido.set(set);
    this.texto.set('');
  }
}
