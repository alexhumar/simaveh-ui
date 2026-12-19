import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';
import type { EntityDefinition } from '../../../entities/registry';
import type { EntityKey } from '../../../entities/types';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { PageLoader } from '../../../shared/ui/page-loader/page-loader';
import { SinAcceso } from '../../../shared/ui/sin-acceso/sin-acceso';
import { injectEntity } from '../data/entity-queries';
import { EntityFormBody, assignableNavigations } from '../entity-form-body/entity-form-body';

/** Alta (`/:slug/nueva`) o edicion (`/:slug/:id/editar`) de una entidad. */
@Component({
  selector: 'app-entity-form-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApiErrorAlert, EntityFormBody, PageLoader, SinAcceso],
  templateUrl: './entity-form-page.html',
})
export class EntityFormPage {
  private readonly auth = inject(AuthService);

  /** Entidad y clave de la URL, resueltas en la ruta (`entities.routes.ts`); sin clave en el alta. */
  readonly definition = input.required<EntityDefinition>();
  readonly entityKey = input<EntityKey>();

  protected readonly permitido = computed(() => {
    const { set } = this.definition();
    const { puedeCrear, puedeModificar } = this.auth.permisos();
    return this.entityKey() === undefined ? puedeCrear(set) : puedeModificar(set);
  });

  /** En edicion: la entidad con sus relaciones asignables, para cargar los valores iniciales. */
  protected readonly entity = injectEntity(
    () => this.definition().set,
    () => (this.permitido() ? this.entityKey() : undefined),
    () => {
      const navigations = assignableNavigations(this.definition());
      return { $expand: navigations.length ? navigations.map((n) => n.name) : undefined };
    },
  );
}
