import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink, type UrlTree } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconArrowLeft from '@tabler/icons-angular/icons/IconArrowLeft';
import IconPencil from '@tabler/icons-angular/icons/IconPencil';
import IconTrash from '@tabler/icons-angular/icons/IconTrash';
import { Notificaciones } from '../../../core/notificaciones/notificaciones';
import { AuthService } from '../../../core/auth/auth.service';
import { ConfirmarDialog, type ConfirmarDialogData } from '../../../shared/ui/confirmar-dialog/confirmar-dialog';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { Patente } from '../../../shared/ui/patente/patente';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { PageLoader } from '../../../shared/ui/page-loader/page-loader';
import {
  ENTITIES,
  concordar,
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  setOfEntity,
  type EntityDefinition,
} from '../../../entities/registry';
import type { EntityKey, EntityRecord } from '../../../entities/types';
import { injectDeleteEntity, injectEntity } from '../data/entity-queries';
import { rutaListado } from '../data/estado-listado';
import { RelationCollection } from '../relation-collection/relation-collection';

interface FilaDetalle {
  nombre: string;
  label: string;
  texto: string;
  /** Link al detalle de la relacionada (solo relaciones simples asignadas). */
  ruta?: string;
}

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
    PageHeader,
    PageLoader,
    Patente,
    RelationCollection,
  ],
  templateUrl: './entity-detail-page.html',
  styleUrl: './entity-detail-page.css',
})
export class EntityDetailPage {
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly notificaciones = inject(Notificaciones);
  private readonly auth = inject(AuthService);

  /** Entidad y clave de la URL, resueltas en la ruta (`entities.routes.ts`). */
  readonly definition = input.required<EntityDefinition>();
  readonly entityKey = input.required<EntityKey>();

  protected readonly IconArrowLeft = IconArrowLeft;
  protected readonly IconPencil = IconPencil;
  protected readonly IconTrash = IconTrash;
  protected readonly permisos = this.auth.permisos;

  protected readonly simples = computed(() => this.definition().navigations.filter((n) => !n.collection));
  protected readonly colecciones = computed(() => this.definition().navigations.filter((n) => n.collection));

  private readonly set = () => this.definition().set;
  protected readonly entity = injectEntity(this.set, this.entityKey, () => {
    const simples = this.simples();
    return { $expand: simples.length ? simples.map((n) => n.name) : undefined };
  });
  private readonly deleteEntity = injectDeleteEntity(this.set);

  /** Estado de la navegacion que trajo al detalle (el listado lo usa para que "Volver" lo restaure). */
  private readonly estadoNavegacion: unknown = this.router.currentNavigation()?.extras.state ?? history.state;
  /** Volver (y despues de eliminar): al listado como se dejo, si se vino desde ahi. */
  protected readonly listado = computed(() => rutaListado(this.set(), this.estadoNavegacion));
  protected readonly listadoUrl = computed<UrlTree>(() => this.router.parseUrl(this.listado()));

  protected readonly titulo = computed(() => displayEntity(this.entity.data(), this.definition().type));
  protected readonly rutaEditar = computed(() => `${entityPath(this.set(), this.entityKey())}/editar`);

  /** Campos y relaciones simples, ya formateados; las relaciones asignadas llevan link a su detalle. */
  protected readonly filas = computed<FilaDetalle[]>(() => {
    const data = this.entity.data();
    if (!data) return [];
    const campos = this.definition().fields.map((f) => ({
      nombre: f.name,
      label: fieldLabel(f.name),
      texto: formatValue(data[f.name], f),
    }));
    const relaciones = this.simples().map((n) => {
      const relacionada = data[n.name] as EntityRecord | null | undefined;
      const set = relacionada ? setOfEntity(relacionada, n.targetSets) : undefined;
      return {
        nombre: n.name,
        label: fieldLabel(n.name),
        texto: displayEntity(relacionada, n.targetType),
        ruta: relacionada && set ? entityPath(set, keyOf(ENTITIES[set], relacionada)) : undefined,
      };
    });
    return [...campos, ...relaciones];
  });

  protected confirmarBorrado(): void {
    const definition = this.definition();
    const key = this.entityKey();
    const data: ConfirmarDialogData = {
      titulo: `Eliminar ${definition.singular.toLowerCase()}`,
      antes: '¿Eliminar ',
      destacado: this.titulo(),
      despues: '? Esta acción no se puede deshacer.',
      confirmar: 'Eliminar',
      accion: () => this.deleteEntity.mutateAsync(key),
    };
    this.dialog
      .open(ConfirmarDialog, { data })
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
