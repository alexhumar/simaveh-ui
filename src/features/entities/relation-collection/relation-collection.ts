import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconPlus from '@tabler/icons-angular/icons/IconPlus';
import IconX from '@tabler/icons-angular/icons/IconX';
import type { EntitySet } from '../../../api/generated/entities';
import { Notificaciones } from '../../../core/notificaciones/notificaciones';
import { AuthService } from '../../../core/auth/auth.service';
import { Paginacion } from '../../../shared/ui/paginacion/paginacion';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { ENTITIES, displayEntity, entityPath, fieldLabel, keyOf, setOfEntity } from '../../../entities/registry';
import type { EntityKey, NavigationMeta } from '../../../entities/types';
import { getApiErrorMessages } from '../../../lib/odata';
import { EntitySelect, type EntityRef } from '../entity-select/entity-select';
import { injectCollectionReference, injectNavigationCollection } from '../data/entity-queries';

const PAGE_SIZE = 10;

/**
 * Relacion de coleccion en el detalle: lista paginada con links, y agregar/quitar si la API lo permite.
 */
@Component({
  selector: 'app-relation-collection',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatCard,
    MatIconButton,
    MatProgressSpinner,
    MatTooltip,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    EntitySelect,
    Paginacion,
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

  protected readonly page = signal(1);
  protected readonly toAdd = signal<EntityRef | null>(null);
  protected readonly targetSets = computed(() => this.navigation().targetSets as EntitySet[]);
  protected readonly titulo = computed(() => fieldLabel(this.navigation().name));

  private readonly navegacion = () => this.navigation().name;
  protected readonly lista = injectNavigationCollection(this.set, this.entityKey, this.navegacion, () => ({
    $top: PAGE_SIZE,
    $skip: (this.page() - 1) * PAGE_SIZE,
    $count: true,
  }));
  private readonly referencias = injectCollectionReference(this.set, this.entityKey, this.navegacion);
  protected readonly add = this.referencias.add;
  protected readonly remove = this.referencias.remove;

  protected readonly total = computed(() => this.lista.data()?.['@odata.count'] ?? 0);
  protected readonly paginas = computed(() => Math.ceil(this.total() / PAGE_SIZE));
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

  protected agregar(): void {
    const toAdd = this.toAdd();
    if (!toAdd) return;
    this.add.mutate(
      { targetSet: toAdd.set, targetKey: toAdd.key },
      { onSuccess: () => this.toAdd.set(null), onError: (e) => this.alFallar(e) },
    );
  }

  protected quitar(targetSet: EntitySet, targetKey: EntityKey): void {
    const items = this.items().length;
    this.remove.mutate(
      { targetSet, targetKey },
      {
        // Era el ultimo de una pagina que no es la primera: esa pagina deja de existir.
        onSuccess: () => {
          if (items === 1 && this.page() > 1) this.page.update((p) => p - 1);
        },
        onError: (e) => this.alFallar(e),
      },
    );
  }

  private alFallar(error: unknown): void {
    this.notificaciones.show({
      color: 'red',
      title: 'No se pudo actualizar la relación',
      message: getApiErrorMessages(error).join(' '),
    });
  }
}
