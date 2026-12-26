import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatPaginator, type PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconPlus from '@tabler/icons-angular/icons/IconPlus';
import IconSearch from '@tabler/icons-angular/icons/IconSearch';
import { AuthService } from '../../../core/auth/auth.service';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { PageLoader } from '../../../shared/ui/page-loader/page-loader';
import {
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  textoNuevo,
  type EntityDefinition,
} from '../../../entities/registry';
import { listSearchFilter, placeholderBusqueda } from '../../../entities/busqueda';
import type { EntityRecord } from '../../../entities/types';
import { debounced } from '../../../lib/debounce';
import { injectEntityList } from '../data/entity-queries';
import { TAMANIOS_PAGINA, estadoDesdeListado, injectEstadoListado } from '../data/estado-listado';

/** Fila de la tabla: link al detalle y texto de cada columna. */
interface Fila {
  ruta: string;
  celdas: Record<string, string>;
}

interface Column {
  name: string;
  label: string;
  sortable: boolean;
  render: (entity: EntityRecord) => string;
}

function columnsOf(definition: EntityDefinition): Column[] {
  const fieldColumns: Column[] = definition.fields.map((f) => ({
    name: f.name,
    label: fieldLabel(f.name),
    sortable: true,
    render: (e) => formatValue(e[f.name], f),
  }));
  const navColumns: Column[] = definition.navigations
    .filter((n) => !n.collection)
    .map((n) => ({
      name: n.name,
      label: fieldLabel(n.name),
      sortable: false,
      render: (e) => displayEntity(e[n.name] as EntityRecord | null, n.targetType),
    }));
  // Id primero, luego campos y relaciones simples.
  const all = [...fieldColumns, ...navColumns].sort((a, b) => Number(b.name === 'Id') - Number(a.name === 'Id'));
  if (!definition.listColumns) return all;
  return definition.listColumns.map((name) => all.find((c) => c.name === name)).filter((c): c is Column => !!c);
}

/**
 * Listado de un entity set: busqueda, orden por columna y paginacion, con el estado en la URL
 * (ver `injectEstadoListado`). El texto de la busqueda se aplica con debounce.
 */
@Component({
  selector: 'app-entity-list-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatFormField,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatInput,
    MatNoDataRow,
    MatPaginator,
    MatPrefix,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatTable,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    PageHeader,
    PageLoader,
  ],
  templateUrl: './entity-list-page.html',
  styleUrl: './entity-list-page.css',
})
export class EntityListPage {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  /** Entidad del slug, resuelta en la ruta (`entities.routes.ts`). */
  readonly definition = input.required<EntityDefinition>();

  protected readonly IconPlus = IconPlus;
  protected readonly IconSearch = IconSearch;
  protected readonly TAMANIOS_PAGINA = TAMANIOS_PAGINA.map(Number);

  // Busqueda, pagina, filas y orden viven en la URL; el texto se aplica con debounce.
  protected readonly listado = injectEstadoListado(this.definition);
  protected readonly estado = this.listado.estado;
  private readonly busquedaAplicada = debounced(
    computed(() => this.estado().busqueda),
    300,
  );

  protected readonly columnas = computed(() => columnsOf(this.definition()));
  protected readonly nombresColumnas = computed(() => this.columnas().map((c) => c.name));
  protected readonly top = computed(() => Number(this.estado().tam));

  protected readonly lista = injectEntityList(
    () => this.definition().set,
    () => {
      const definition = this.definition();
      const { pagina, orden } = this.estado();
      const expand = definition.navigations.filter(
        (n) => !n.collection && this.columnas().some((c) => c.name === n.name),
      );
      return {
        $top: this.top(),
        $skip: (pagina - 1) * this.top(),
        $count: true,
        $filter: listSearchFilter(definition, this.busquedaAplicada()),
        $orderby: [`${orden.field}${orden.desc ? ' desc' : ''}`],
        $expand: expand.length ? expand.map((n) => n.name) : undefined,
      };
    },
  );

  /** Filas ya formateadas: el link al detalle y el texto de cada celda. */
  protected readonly filas = computed<Fila[]>(() => {
    const definition = this.definition();
    const columnas = this.columnas();
    return (this.lista.data()?.value ?? []).map((entity) => ({
      ruta: entityPath(definition.set, keyOf(definition, entity)),
      celdas: Object.fromEntries(columnas.map((c) => [c.name, c.render(entity)])),
    }));
  });
  protected readonly total = computed(() => this.lista.data()?.['@odata.count'] ?? 0);
  private readonly totalPaginas = computed(() => Math.max(1, Math.ceil(this.total() / this.top())));
  /** Texto del cuadro de busqueda; undefined si la entidad no tiene donde buscar (no se muestra el cuadro). */
  protected readonly placeholderBusqueda = computed(() => placeholderBusqueda(this.definition()));
  protected readonly puedeCrear = computed(() => this.auth.permisos().puedeCrear(this.definition().set));
  protected readonly rutaNueva = computed(() => `${entityPath(this.definition().set)}/nueva`);
  protected readonly textoNuevo = computed(() => textoNuevo(this.definition()));
  /** Estado del listado que viaja al detalle, para que "Volver" lo restaure. */
  protected readonly estadoDetalle = computed(() => estadoDesdeListado(this.listado.search()));

  constructor() {
    // Pagina que ya no existe (URL vieja, o se borro el ultimo registro de la ultima): pasar a la ultima.
    effect(() => {
      const fueraDeRango =
        this.lista.data() !== undefined && this.total() > 0 && this.estado().pagina > this.totalPaginas();
      if (fueraDeRango) untracked(() => this.listado.setPagina(this.totalPaginas(), true));
    });
  }

  /** Cambio en el paginador: de filas por pagina (vuelve a la primera) o de pagina (la URL las cuenta desde 1). */
  protected paginar({ pageSize, pageIndex }: PageEvent): void {
    if (pageSize !== this.top()) this.listado.setTam(String(pageSize));
    else this.listado.setPagina(pageIndex + 1);
  }

  protected abrir(fila: Fila): void {
    void this.router.navigateByUrl(fila.ruta, { state: this.estadoDetalle() });
  }
}
