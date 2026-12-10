import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import type { EntitySet } from '../../api/generated/entities';
import { AuthService } from '../../auth/auth.service';
import { ICONO_GRUPO } from '../../components/menu-icons';
import { PageHeader } from '../../components/page-header';
import { ApiErrorAlert } from '../../components/query-state';
import { ENTITIES, entityPath } from '../../entities/registry';
import { injectEntityList } from '../entities/entity-queries';
import { ProximosMantenimientosCard } from './proximos-mantenimientos-card';

const DESTACADAS: EntitySet[] = [
  'Automoviles',
  'Mantenimientos',
  'ServiciosReparadores',
  'Reparadores',
  'Repuestos',
  'Marcas',
];

/** Total de un entity set, con link al listado. */
@Component({
  selector: 'app-count-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCard, RouterLink, TablerIconComponent, ApiErrorAlert],
  template: `
    @if (lista.error(); as error) {
      <app-api-error-alert [error]="error" [title]="'No se pudo cargar ' + definition().plural.toLowerCase()" />
    } @else {
      <a [routerLink]="ruta()" class="enlace">
        <mat-card class="tarjeta">
          <span class="icono">
            <tabler-icon [icon]="icono()" [size]="24" [stroke]="1.6" aria-hidden="true" />
          </span>
          <div>
            <div class="tenue texto-chico">{{ definition().plural }}</div>
            <div class="total">{{ lista.data()?.['@odata.count'] ?? '—' }}</div>
          </div>
        </mat-card>
      </a>
    }
  `,
  styles: `
    .enlace {
      color: inherit;
      text-decoration: none;
    }
    .tarjeta {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 16px;
      padding: 16px;
    }
    .enlace:hover .tarjeta {
      background: var(--mat-sys-surface-container-low);
    }
    .icono {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 8px;
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
    }
    .total {
      font-size: 1.25rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class CountCard {
  readonly set = input.required<EntitySet>();
  protected readonly definition = computed(() => ENTITIES[this.set()]);
  protected readonly icono = computed(() => ICONO_GRUPO[this.definition().group]);
  protected readonly ruta = computed(() => entityPath(this.set()));
  // $top=0 + $count=true: solo el total.
  protected readonly lista = injectEntityList(this.set, () => ({ $top: 0, $count: true }));
}

@Component({
  selector: 'app-inicio-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, CountCard, ProximosMantenimientosCard],
  template: `
    <div class="stack">
      <app-page-header title="Inicio">
        <div descripcion class="tenue">Hola, {{ auth.cuenta()?.usuario }}.</div>
      </app-page-header>
      @if (conAvisos()) {
        <app-proximos-mantenimientos-card />
      }
      <div class="grilla">
        @for (set of visibles(); track set) {
          <app-count-card [set]="set" />
        }
      </div>
    </div>
  `,
  styles: `
    .grilla {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    @media (min-width: 576px) {
      .grilla {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (min-width: 992px) {
      .grilla {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  `,
})
export class InicioPage {
  protected readonly auth = inject(AuthService);
  /** El rol Usuario ve solo lo que gestiona; el administrador, todas las destacadas. */
  protected readonly visibles = computed(() => {
    const { esAdmin, puedeGestionar } = this.auth.permisos();
    return DESTACADAS.filter((set) => esAdmin || puedeGestionar(set));
  });
  /** Sin persona vinculada no hay vehiculos propios (el layout ya lo avisa): no se muestran los avisos. */
  protected readonly conAvisos = computed(() => this.auth.permisos().esAdmin || this.auth.cuenta()?.usuarioId != null);
}
