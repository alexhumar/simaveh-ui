import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { NotFound } from '../../components/not-found';
import { ApiErrorAlert } from '../../components/api-error-alert';
import { PageLoader } from '../../components/page-loader';
import { SinAcceso } from '../../components/sin-acceso';
import { injectEntity } from './entity-queries';
import { entityRoute } from './entity-route';
import { EntityFormBody, assignableNavigations } from './entity-form-body';

/** Alta (`/:slug/nueva`) o edicion (`/:slug/:id/editar`) de una entidad. */
@Component({
  selector: 'app-entity-form-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApiErrorAlert, EntityFormBody, NotFound, PageLoader, SinAcceso],
  templateUrl: './entity-form-page.html',
})
export class EntityFormPage {
  private readonly auth = inject(AuthService);

  /** Parametros de la ruta (`/:slug/:id/editar`; sin `id` en el alta). */
  readonly slug = input<string>();
  readonly id = input<string>();

  private readonly ruta = computed(() => entityRoute(this.slug(), this.id()));
  protected readonly definition = computed(() => this.ruta().definition);
  protected readonly entityKey = computed(() => this.ruta().key);
  protected readonly permitido = computed(() => {
    const definition = this.definition();
    if (!definition) return false;
    const { puedeCrear, puedeModificar } = this.auth.permisos();
    return this.entityKey() === undefined ? puedeCrear(definition.set) : puedeModificar(definition.set);
  });

  /** En edicion: la entidad con sus relaciones asignables, para cargar los valores iniciales. */
  protected readonly entity = injectEntity(
    () => this.definition()?.set ?? 'Marcas',
    () => (this.definition() && this.permitido() ? this.entityKey() : undefined),
    () => {
      const definition = this.definition();
      const navigations = definition ? assignableNavigations(definition) : [];
      return { $expand: navigations.length ? navigations.map((n) => n.name) : undefined };
    },
  );
}
