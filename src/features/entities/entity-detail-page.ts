import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink, type UrlTree } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconArrowLeft from '@tabler/icons-angular/icons/IconArrowLeft';
import IconPencil from '@tabler/icons-angular/icons/IconPencil';
import IconTrash from '@tabler/icons-angular/icons/IconTrash';
import { Notificaciones } from '../../app/notificaciones';
import { AuthService } from '../../auth/auth.service';
import { ConfirmarDialog, type ConfirmarDialogData } from '../../components/confirmar-dialog';
import { NotFound } from '../../components/not-found';
import { PageHeader } from '../../components/page-header';
import { Patente } from '../../components/patente';
import { ApiErrorAlert, PageLoader } from '../../components/query-state';
import {
  ENTITIES,
  concordar,
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  setOfEntity,
} from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import { injectDeleteEntity, injectEntity } from './entity-queries';
import { entityRoute } from './entity-route';
import { rutaListado } from './estado-listado';
import { RelationCollection } from './relation-collection';

/** Detalle de una entidad: campos, relaciones simples (con link) y una tarjeta por coleccion. */
@Component({
  selector: 'app-entity-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatCard,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    NotFound,
    PageHeader,
    PageLoader,
    Patente,
    RelationCollection,
  ],
  template: `
    @if (!definition() || entityKey() === undefined) {
      <app-not-found />
    } @else if (entity.isPending()) {
      <app-page-loader />
    } @else if (entity.error(); as error) {
      <app-api-error-alert [error]="error" [title]="'No se pudo cargar ' + definition()!.singular.toLowerCase()" />
    } @else {
      @let def = definition()!;
      @let data = entity.data()!;
      <div class="stack detalle">
        <app-page-header
          [title]="def.tituloComo === 'patente' ? '' : titulo()"
          [migas]="[{ label: def.plural, to: listado() }]"
        >
          @if (def.tituloComo === 'patente') {
            <app-patente titulo [valor]="titulo()" size="lg" />
          }
          <ng-container acciones>
            <a matButton="outlined" [routerLink]="listadoUrl()">
              <tabler-icon [icon]="IconArrowLeft" [size]="18" aria-hidden="true" />
              Volver
            </a>
            @if (permisos().puedeModificar(def.set)) {
              <a matButton="filled" [routerLink]="rutaEditar()">
                <tabler-icon [icon]="IconPencil" [size]="18" aria-hidden="true" />
                Editar
              </a>
            }
            @if (permisos().puedeBorrar(def.set)) {
              <button matButton="tonal" type="button" class="boton-peligro" (click)="confirmarBorrado()">
                <tabler-icon [icon]="IconTrash" [size]="18" aria-hidden="true" />
                Eliminar
              </button>
            }
          </ng-container>
        </app-page-header>

        <mat-card class="tarjeta">
          <div class="grid-2">
            @for (f of def.fields; track f.name) {
              <div>
                <div class="tenue texto-chico">{{ etiqueta(f.name) }}</div>
                <div>{{ formatear(data[f.name], f) }}</div>
              </div>
            }
            @for (n of simples(); track n.name) {
              @let relacionada = relacion(data, n.name);
              @let setRelacionado = relacionada ? setDe(relacionada, n.targetSets) : undefined;
              <div>
                <div class="tenue texto-chico">{{ etiqueta(n.name) }}</div>
                @if (relacionada && setRelacionado) {
                  <a [routerLink]="rutaRelacionada(setRelacionado, relacionada)">{{
                    mostrar(relacionada, n.targetType)
                  }}</a>
                } @else {
                  <div>{{ mostrar(relacionada, n.targetType) }}</div>
                }
              </div>
            }
          </div>
        </mat-card>

        @if (colecciones().length > 0) {
          <div class="grid-2-md">
            @for (n of colecciones(); track n.name) {
              <app-relation-collection [set]="def.set" [entityKey]="entityKey()!" [navigation]="n" />
            }
          </div>
        }
      </div>
    }
  `,
  styles: `
    .detalle {
      max-width: 960px;
    }
    .tarjeta {
      padding: 16px;
    }
  `,
})
export class EntityDetailPage {
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly notificaciones = inject(Notificaciones);
  private readonly auth = inject(AuthService);

  /** Parametros de la ruta (`/:slug/:id`). */
  readonly slug = input<string>();
  readonly id = input<string>();

  protected readonly IconArrowLeft = IconArrowLeft;
  protected readonly IconPencil = IconPencil;
  protected readonly IconTrash = IconTrash;
  protected readonly permisos = this.auth.permisos;

  private readonly ruta = computed(() => entityRoute(this.slug(), this.id()));
  protected readonly definition = computed(() => this.ruta().definition);
  protected readonly entityKey = computed(() => this.ruta().key);
  protected readonly simples = computed(() => this.definition()?.navigations.filter((n) => !n.collection) ?? []);
  protected readonly colecciones = computed(() => this.definition()?.navigations.filter((n) => n.collection) ?? []);

  private readonly set = () => this.definition()?.set ?? 'Marcas';
  protected readonly entity = injectEntity(
    this.set,
    () => (this.definition() ? this.entityKey() : undefined),
    () => {
      const simples = this.simples();
      return { $expand: simples.length ? simples.map((n) => n.name) : undefined };
    },
  );
  private readonly deleteEntity = injectDeleteEntity(this.set);

  /** Estado de la navegacion que trajo al detalle (el listado lo usa para que "Volver" lo restaure). */
  private readonly estadoNavegacion: unknown = this.router.currentNavigation()?.extras.state ?? history.state;
  /** Volver (y despues de eliminar): al listado como se dejo, si se vino desde ahi. */
  protected readonly listado = computed(() => rutaListado(this.set(), this.estadoNavegacion));
  protected readonly listadoUrl = computed<UrlTree>(() => this.router.parseUrl(this.listado()));

  protected readonly titulo = computed(() => displayEntity(this.entity.data(), this.definition()?.type ?? ''));
  protected readonly rutaEditar = computed(() => `${entityPath(this.set(), this.entityKey()!)}/editar`);

  protected etiqueta = fieldLabel;
  protected formatear = formatValue;
  protected mostrar = displayEntity;
  protected setDe = setOfEntity;

  protected relacion(data: EntityRecord, nombre: string): EntityRecord | null | undefined {
    return data[nombre] as EntityRecord | null | undefined;
  }

  protected rutaRelacionada(set: ReturnType<typeof setOfEntity> & string, relacionada: EntityRecord): string {
    return entityPath(set, keyOf(ENTITIES[set], relacionada));
  }

  protected confirmarBorrado(): void {
    const definition = this.definition()!;
    const key = this.entityKey()!;
    const data: ConfirmarDialogData = {
      titulo: `Eliminar ${definition.singular.toLowerCase()}`,
      antes: '¿Eliminar ',
      destacado: this.titulo(),
      despues: '? Esta acción no se puede deshacer.',
      confirmar: 'Eliminar',
      accion: () => this.deleteEntity.mutateAsync(key),
    };
    this.dialog
      .open(ConfirmarDialog, { data, width: '440px' })
      .afterClosed()
      .subscribe((eliminado) => {
        if (!eliminado) return;
        this.notificaciones.show({
          color: 'green',
          message: `${definition.singular} ${concordar(definition, 'eliminad')}.`,
        });
        void this.router.navigateByUrl(this.listado());
      });
  }
}
