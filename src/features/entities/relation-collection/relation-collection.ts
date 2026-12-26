import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormRoot, form } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatList, MatListItem, MatListItemMeta } from '@angular/material/list';
import { MatPaginator } from '@angular/material/paginator';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconPlus from '@tabler/icons-angular/icons/IconPlus';
import IconX from '@tabler/icons-angular/icons/IconX';
import { TAMANIO_PAGINA_API, type EntitySet } from '../../../api/generated/entities';
import { Notificaciones } from '../../../core/notificaciones';
import { AuthService } from '../../../core/auth/auth.service';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { ENTITIES, displayEntity, entityPath, fieldLabel, keyOf, setOfEntity } from '../../../entities/registry';
import type { EntityKey, NavigationMeta } from '../../../entities/types';
import { getApiErrorMessages } from '../../../lib/odata';
import { EntitySelect, type EntityRef } from '../entity-select/entity-select';
import { injectCollectionReference, injectNavigationCollection } from '../data/entity-queries';

/** No mas de los elementos que entran en una respuesta de la API. */
const PAGE_SIZE = Math.min(10, TAMANIO_PAGINA_API);

/**
 * Relacion de coleccion en el detalle: lista paginada con links, y agregar/quitar si la API lo permite.
 */
@Component({
  selector: 'app-relation-collection',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormRoot,
    MatButton,
    MatCard,
    MatIconButton,
    MatList,
    MatListItem,
    MatListItemMeta,
    MatPaginator,
    MatProgressSpinner,
    MatTooltip,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    EntitySelect,
  ],
  templateUrl: './relation-collection.html',
  styleUrl: './relation-collection.css',
})
export class RelationCollection {
  private readonly notificaciones = inject(Notificaciones);
  private readonly auth = inject(AuthService);

  readonly set = input.required<EntitySet>();
  readonly entityKey = input.required<EntityKey>();
  readonly navigation = input.required<NavigationMeta>();

  protected readonly PAGE_SIZE = PAGE_SIZE;
  protected readonly IconPlus = IconPlus;
  protected readonly IconX = IconX;

  /** Pagina actual, desde 0 (como la cuenta `mat-paginator`). */
  protected readonly pagina = signal(0);
  protected readonly formulario = form(signal<{ elegida: EntityRef | null }>({ elegida: null }), {
    submission: { action: async () => this.agregar() },
  });
  protected readonly elegida = computed(() => this.formulario.elegida().value());
  protected readonly targetSets = computed(() => this.navigation().targetSets as EntitySet[]);
  protected readonly titulo = computed(() => fieldLabel(this.navigation().name));

  private readonly navegacion = () => this.navigation().name;
  protected readonly lista = injectNavigationCollection(this.set, this.entityKey, this.navegacion, () => ({
    $top: PAGE_SIZE,
    $skip: this.pagina() * PAGE_SIZE,
    $count: true,
  }));
  private readonly referencias = injectCollectionReference(this.set, this.entityKey, this.navegacion);
  protected readonly add = this.referencias.add;
  protected readonly remove = this.referencias.remove;

  protected readonly total = computed(() => this.lista.data()?.['@odata.count'] ?? 0);
  protected readonly items = computed(() =>
    (this.lista.data()?.value ?? []).map((entity) => {
      const targetSet = setOfEntity(entity, this.targetSets());
      const key = targetSet ? keyOf(ENTITIES[targetSet], entity) : (entity['Id'] as EntityKey);
      return {
        entity,
        targetSet,
        key,
        texto: displayEntity(entity, this.navigation().targetType),
        ruta: targetSet ? entityPath(targetSet, key) : undefined,
      };
    }),
  );
  protected readonly clavesActuales = computed(() => this.items().map((i) => i.key));

  // Las relaciones ($ref) se escriben con los permisos de la entidad que las contiene.
  protected readonly canAdd = computed(
    () => this.navigation().canAdd && this.auth.permisos().puedeModificar(this.set()),
  );
  protected readonly canRemove = computed(
    () => this.navigation().canRemove && this.auth.permisos().puedeModificar(this.set()),
  );

  private agregar(): void {
    const elegida = this.elegida();
    if (!elegida) return;
    this.add.mutate(
      { targetSet: elegida.set, targetKey: elegida.key },
      { onSuccess: () => this.formulario.elegida().value.set(null), onError: (e) => this.alFallar(e) },
    );
  }

  protected quitar(targetSet: EntitySet, targetKey: EntityKey): void {
    const items = this.items().length;
    this.remove.mutate(
      { targetSet, targetKey },
      {
        // Era el ultimo de una pagina que no es la primera: esa pagina deja de existir.
        onSuccess: () => {
          if (items === 1 && this.pagina() > 0) this.pagina.update((p) => p - 1);
        },
        onError: (e) => this.alFallar(e),
      },
    );
  }

  private alFallar(error: unknown): void {
    this.notificaciones.show(`No se pudo actualizar la relación. ${getApiErrorMessages(error).join(' ')}`);
  }
}
