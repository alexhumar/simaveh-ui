import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconPlus from '@tabler/icons-angular/icons/IconPlus';
import IconX from '@tabler/icons-angular/icons/IconX';
import type { EntitySet } from '../../api/generated/entities';
import { Notificaciones } from '../../app/notificaciones';
import { AuthService } from '../../auth/auth.service';
import { Paginacion } from '../../components/paginacion';
import { ApiErrorAlert } from '../../components/query-state';
import { ENTITIES, displayEntity, entityPath, fieldLabel, keyOf, setOfEntity } from '../../entities/registry';
import type { EntityKey, NavigationMeta } from '../../entities/types';
import { getApiErrorMessages } from '../../lib/odata';
import { EntitySelect, type EntityRef } from './entity-select';
import { injectCollectionReference, injectNavigationCollection } from './entity-queries';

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
  template: `
    <mat-card class="tarjeta stack">
      <div class="group-between">
        <h4>{{ titulo() }}</h4>
        <span class="tenue texto-chico">{{ total() }}</span>
      </div>

      @if (canAdd()) {
        <div class="agregar">
          <app-entity-select
            class="selector"
            [sets]="targetSets()"
            [(value)]="toAdd"
            placeholder="Buscar para agregar..."
            [excludeKeys]="clavesActuales()"
          />
          <button matButton="filled" type="button" [disabled]="!toAdd() || add.isPending()" (click)="agregar()">
            @if (add.isPending()) {
              <mat-progress-spinner class="boton-spinner" mode="indeterminate" diameter="16" />
            } @else {
              <tabler-icon [icon]="IconPlus" [size]="18" aria-hidden="true" />
            }
            Agregar
          </button>
        </div>
      }

      @if (lista.error(); as error) {
        <app-api-error-alert [error]="error" />
      }
      @if (!lista.isPending() && items().length === 0) {
        <div class="tenue texto-chico">Sin elementos.</div>
      }
      @if (items().length > 0) {
        <table class="tabla">
          <tbody>
            @for (item of items(); track item.targetSet + '-' + item.key) {
              <tr>
                <td>
                  @if (item.targetSet) {
                    <a [routerLink]="ruta(item.targetSet, item.key)">{{ item.texto }}</a>
                  } @else {
                    {{ item.texto }}
                  }
                </td>
                @if (canRemove() && item.targetSet) {
                  <td class="quitar">
                    <button
                      matIconButton
                      type="button"
                      class="boton-peligro"
                      matTooltip="Quitar de la relación"
                      [attr.aria-label]="'Quitar ' + item.texto"
                      [disabled]="remove.isPending()"
                      (click)="quitar(item.targetSet, item.key)"
                    >
                      @if (remove.isPending() && remove.variables()?.targetKey === item.key) {
                        <mat-progress-spinner mode="indeterminate" diameter="16" />
                      } @else {
                        <tabler-icon [icon]="IconX" [size]="16" aria-hidden="true" />
                      }
                    </button>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      }
      @if (total() > PAGE_SIZE) {
        <app-paginacion size="sm" [total]="paginas()" [value]="page()" (change)="page.set($event)" />
      }
    </mat-card>
  `,
  styles: `
    .tarjeta {
      padding: 16px;
      gap: 12px;
    }
    .agregar {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    .agregar button {
      margin-top: 10px;
    }
    .selector {
      flex: 1;
    }
    td.quitar {
      width: 48px;
      padding: 0;
    }
  `,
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
      return { entity, targetSet, key, texto: displayEntity(entity, this.navigation().targetType) };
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

  protected ruta(set: EntitySet, key: EntityKey): string {
    return entityPath(set, key);
  }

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
