import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, signal } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatIconButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconX from '@tabler/icons-angular/icons/IconX';
import { TAMANIO_PAGINA_API, type EntitySet } from '../../../api/generated/entities';

/** Opciones que muestra el selector (no mas de las que entran en una respuesta de la API). */
const OPCIONES = Math.min(20, TAMANIO_PAGINA_API);
import {
  ENTITIES,
  defaultSortOf,
  displayEntity,
  displayFieldsOf,
  keyOf,
  searchFilter,
} from '../../../entities/registry';
import type { EntityKey } from '../../../entities/types';
import { debounced } from '../../../lib/debounce';
import { mensajeError } from '../../../shared/forms/mensaje-error';
import { injectEntityList } from '../data/entity-queries';

export interface EntityRef {
  set: EntitySet;
  key: EntityKey;
  label: string;
}

/**
 * Selector con busqueda remota sobre uno o varios entity sets (mas de uno para tipos abstractos, ej. Persona ->
 * Reparadores | Usuarios: primero se elige el set). Edita un campo de Signal Forms (`[field]`) cuyo valor es la entidad
 * elegida o null; si el campo no es obligatorio, se puede vaciar. Escribir sin elegir una opcion lo deja vacio.
 */
@Component({
  selector: 'app-entity-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormField,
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
    TablerIconComponent,
  ],
  templateUrl: './entity-select.html',
  styleUrl: './entity-select.css',
})
export class EntitySelect {
  readonly field = input.required<FieldTree<EntityRef | null>>();
  readonly sets = input.required<EntitySet[]>();
  readonly label = input<string>();
  readonly placeholder = input('Buscar...');
  /** Claves a excluir de las opciones (ej. elementos ya agregados a una coleccion). */
  readonly excludeKeys = input<EntityKey[]>([]);

  protected readonly IconX = IconX;
  protected readonly mensajeError = mensajeError;
  protected readonly mostrar = (elegida: EntityRef | null): string => elegida?.label ?? '';

  private readonly valor = computed(() => this.field()().value());
  /** Set elegido con los botones; mientras no se elige, el del valor o el primero. */
  private readonly setElegido = signal<EntitySet | null>(null);
  protected readonly set = computed(() => this.setElegido() ?? this.valor()?.set ?? this.sets()[0]!);
  /** Botones para elegir el set (tipos abstractos). */
  protected readonly botonesSet = computed(() => this.sets().map((set) => ({ set, label: ENTITIES[set].singular })));

  /** Texto buscado: lo que se esta escribiendo. Al elegir una opcion o cerrar la lista, se vuelve a buscar todo. */
  protected readonly busqueda = linkedSignal({ source: this.valor, computation: () => '' });
  private readonly busquedaAplicada = debounced(this.busqueda, 300);

  protected readonly lista = injectEntityList(this.set, () => {
    const definition = ENTITIES[this.set()];
    const display = displayFieldsOf(definition.type, definition.fields).filter((n) =>
      definition.fields.some((f) => f.name === n),
    );
    return {
      $top: OPCIONES,
      $filter: searchFilter(definition, this.busquedaAplicada()),
      $orderby: [defaultSortOf(definition)],
      $select: [...new Set([definition.key.name, ...display])],
    };
  });

  protected readonly opciones = computed((): EntityRef[] => {
    const set = this.set();
    const definition = ENTITIES[set];
    const excluidas = this.excludeKeys();
    return (this.lista.data()?.value ?? [])
      .map((e) => ({ set, key: keyOf(definition, e), label: displayEntity(e, definition.type) }))
      .filter((o) => !excluidas.includes(o.key));
  });

  protected cambiarSet(set: EntitySet): void {
    this.setElegido.set(set);
    this.field()().value.set(null);
  }
}
