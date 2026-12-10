import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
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
import { AuthService } from '../../auth/auth.service';
import { NotFound } from '../../components/not-found';
import { PageHeader } from '../../components/page-header';
import { Paginacion } from '../../components/paginacion';
import { ApiErrorAlert, PageLoader } from '../../components/query-state';
import {
  ENTITIES,
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  searchFieldsOf,
  searchFilter,
  textoNuevo,
  type EntityDefinition,
} from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import { debounced } from '../../lib/debounce';
import { injectEntityList } from './entity-queries';
import { entityRoute } from './entity-route';
import { TAMANIOS_PAGINA, estadoDesdeListado, injectEstadoListado } from './estado-listado';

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
    MatOption,
    MatPrefix,
    MatRow,
    MatRowDef,
    MatSelect,
    MatSort,
    MatSortHeader,
    MatTable,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    NotFound,
    PageHeader,
    PageLoader,
    Paginacion,
  ],
  templateUrl: './entity-list-page.html',
  styles: `
    .busqueda {
      flex: 1;
    }
    .filas {
      width: 90px;
      margin-left: auto;
    }
    table {
      min-width: 600px;
      transition: opacity 150ms;
    }
    table.recargando {
      opacity: 0.6;
    }
    tr.mat-mdc-row {
      cursor: pointer;
    }
    .vacio {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 16px 0;
    }
  `,
})
export class EntityListPage {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  /** Parametro de la ruta (`/:slug`). */
  readonly slug = input<string>();

  protected readonly IconPlus = IconPlus;
  protected readonly IconSearch = IconSearch;
  protected readonly TAMANIOS_PAGINA = TAMANIOS_PAGINA;

  protected readonly definition = computed(() => entityRoute(this.slug(), undefined).definition);
  /** Definicion para las consultas mientras no hay una valida (la pantalla muestra "no encontrada"). */
  private readonly def = computed(() => this.definition() ?? ENTITIES.Marcas);

  // Busqueda, pagina, filas y orden viven en la URL; el texto se aplica con debounce.
  private readonly listado = injectEstadoListado(this.def);
  protected readonly estado = this.listado.estado;
  private readonly busquedaAplicada = debounced(
    computed(() => this.estado().busqueda),
    300,
  );

  protected readonly columnas = computed(() => columnsOf(this.def()));
  protected readonly nombresColumnas = computed(() => this.columnas().map((c) => c.name));
  private readonly top = computed(() => Number(this.estado().tam));

  protected readonly lista = injectEntityList(
    () => this.def().set,
    () => {
      const definition = this.def();
      const { pagina, orden } = this.estado();
      const expand = definition.navigations.filter(
        (n) => !n.collection && this.columnas().some((c) => c.name === n.name),
      );
      return {
        $top: this.top(),
        $skip: (pagina - 1) * this.top(),
        $count: true,
        $filter: searchFilter(definition, this.busquedaAplicada()),
        $orderby: [`${orden.field}${orden.desc ? ' desc' : ''}`],
        $expand: expand.length ? expand.map((n) => n.name) : undefined,
      };
    },
  );

  protected readonly filas = computed(() => this.lista.data()?.value ?? []);
  protected readonly total = computed(() => this.lista.data()?.['@odata.count'] ?? 0);
  protected readonly totalPaginas = computed(() => Math.max(1, Math.ceil(this.total() / this.top())));
  protected readonly hayCamposDeTexto = computed(() => searchFieldsOf(this.def()).length > 0);
  protected readonly canSearch = computed(() => this.hayCamposDeTexto() || this.def().key.kind === 'number');
  protected readonly puedeCrear = computed(() => this.auth.permisos().puedeCrear(this.def().set));
  protected readonly rutaNueva = computed(() => `${entityPath(this.def().set)}/nueva`);
  protected readonly textoNuevo = computed(() => textoNuevo(this.def()));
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

  protected ruta(entity: EntityRecord): string {
    return entityPath(this.def().set, keyOf(this.def(), entity));
  }

  protected abrir(entity: EntityRecord): void {
    void this.router.navigateByUrl(this.ruta(entity), { state: this.estadoDetalle() });
  }

  protected setBusqueda(texto: string): void {
    this.listado.setBusqueda(texto);
  }

  protected setTam(tam: string): void {
    this.listado.setTam(tam);
  }

  protected setPagina(pagina: number): void {
    this.listado.setPagina(pagina);
  }

  protected alternarOrden(campo: string): void {
    this.listado.alternarOrden(campo);
  }

  protected totalTexto(): string {
    const definition = this.def();
    const total = this.total();
    return `${total} ${total === 1 ? definition.singular.toLowerCase() : definition.plural.toLowerCase()}`;
  }
}
