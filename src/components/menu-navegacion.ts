import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TablerIconComponent, type TablerIcon } from '@tabler/icons-angular';
import IconChevronRight from '@tabler/icons-angular/icons/IconChevronRight';
import IconHome from '@tabler/icons-angular/icons/IconHome';
import IconShieldLock from '@tabler/icons-angular/icons/IconShieldLock';
import IconUserCircle from '@tabler/icons-angular/icons/IconUserCircle';
import { AuthService } from '../auth/auth.service';
import { ENTITIES, MENU, entityPath } from '../entities/registry';
import { ICONO_GRUPO } from './menu-icons';

interface Enlace {
  to: string;
  label: string;
  active: boolean;
  icono?: TablerIcon;
}

interface Grupo {
  label: string;
  icono: TablerIcon;
  enlaces: Enlace[];
}

const ADMINISTRACION = 'Administración';

/**
 * Administrador: todas las entidades agrupadas + Administración.
 * Usuario: solo lo que puede gestionar ("Mis datos") y su perfil; el resto (catálogos) se consulta desde las
 * relaciones y los selectores, en modo lectura.
 */
@Component({
  selector: 'app-menu-navegacion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, TablerIconComponent],
  template: `
    <ng-template #enlace let-e>
      <a class="item" [class.activo]="e.active" [routerLink]="e.to" (click)="navegar.emit()">
        @if (e.icono) {
          <tabler-icon [icon]="e.icono" [size]="18" [stroke]="1.6" aria-hidden="true" />
        }
        <span>{{ e.label }}</span>
      </a>
    </ng-template>

    <nav>
      <ng-container *ngTemplateOutlet="enlace; context: { $implicit: inicio() }" />
      @if (permisos().esAdmin) {
        @for (g of grupos(); track g.label) {
          <button
            type="button"
            class="item grupo"
            [attr.aria-expanded]="abiertos().has(g.label)"
            (click)="alternar(g.label)"
          >
            <tabler-icon [icon]="g.icono" [size]="18" [stroke]="1.6" aria-hidden="true" />
            <span>{{ g.label }}</span>
            <tabler-icon
              class="chevron"
              [class.abierto]="abiertos().has(g.label)"
              [icon]="IconChevronRight"
              [size]="14"
              aria-hidden="true"
            />
          </button>
          @if (abiertos().has(g.label)) {
            <div class="hijos">
              @for (e of g.enlaces; track e.to) {
                <ng-container *ngTemplateOutlet="enlace; context: { $implicit: e }" />
              }
            </div>
          }
        }
      } @else {
        <div class="seccion">Mis datos</div>
        @for (e of propias(); track e.to) {
          <ng-container *ngTemplateOutlet="enlace; context: { $implicit: e }" />
        }
      }
    </nav>
  `,
  styles: `
    nav {
      display: flex;
      flex-direction: column;
      padding: 8px;
    }
    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      box-sizing: border-box;
      padding: 8px 12px;
      border: none;
      border-radius: 4px;
      background: none;
      color: inherit;
      font: inherit;
      font-size: 0.875rem;
      text-align: left;
      text-decoration: none;
      cursor: pointer;
    }
    .item:hover {
      background: var(--mat-sys-surface-container-high);
      text-decoration: none;
    }
    .item:focus-visible {
      outline: 2px solid var(--mat-sys-primary);
      outline-offset: -2px;
    }
    .item.activo {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
      font-weight: 500;
    }
    .grupo {
      font-weight: 600;
    }
    .grupo span {
      flex: 1;
    }
    .chevron {
      transition: transform 150ms ease;
    }
    .chevron.abierto {
      transform: rotate(90deg);
    }
    .hijos {
      padding-left: 28px;
    }
    .seccion {
      padding: 0 12px;
      margin: 16px 0 4px;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--texto-tenue);
    }
  `,
})
export class MenuNavegacion implements OnInit {
  private readonly auth = inject(AuthService);
  /** Ruta actual, sin query string. */
  readonly pathname = input.required<string>();
  readonly navegar = output();

  protected readonly IconChevronRight = IconChevronRight;
  protected readonly permisos = this.auth.permisos;
  private readonly section = computed(() => this.pathname().split('/')[1] ?? '');

  protected readonly inicio = computed<Enlace>(() => ({
    to: '/',
    label: 'Inicio',
    active: this.section() === '',
    icono: IconHome,
  }));

  protected readonly grupos = computed<Grupo[]>(() => {
    const section = this.section();
    const pathname = this.pathname();
    return [
      ...MENU.map(({ group, entities }) => ({
        label: group,
        icono: ICONO_GRUPO[group],
        enlaces: entities.map((e) => ({ to: `/${e.slug}`, label: e.plural, active: e.slug === section })),
      })),
      {
        label: ADMINISTRACION,
        icono: IconShieldLock,
        enlaces: [
          {
            to: '/administracion/cuentas',
            label: 'Cuentas',
            active: pathname.startsWith('/administracion/cuentas'),
          },
        ],
      },
    ];
  });

  protected readonly propias = computed<Enlace[]>(() => {
    const { puedeGestionar } = this.permisos();
    const section = this.section();
    const pathname = this.pathname();
    const cuenta = this.auth.cuenta();
    const enlaces: Enlace[] = Object.values(ENTITIES)
      .filter((e) => e.set !== 'Usuarios' && puedeGestionar(e.set))
      .sort((a, b) => a.plural.localeCompare(b.plural, 'es'))
      .map((e) => ({ to: `/${e.slug}`, label: e.plural, active: e.slug === section, icono: ICONO_GRUPO[e.group] }));
    const perfil = cuenta?.usuarioId != null ? entityPath('Usuarios', cuenta.usuarioId) : undefined;
    if (perfil) enlaces.push({ to: perfil, label: 'Mi perfil', active: pathname === perfil, icono: IconUserCircle });
    return enlaces;
  });

  /** Grupos abiertos. */
  protected readonly abiertos = signal(new Set<string>());

  /** De entrada se abre el grupo que contiene la sección actual. */
  ngOnInit(): void {
    const section = this.section();
    const grupo = MENU.find((m) => m.entities.some((e) => e.slug === section))?.group;
    if (grupo) this.abiertos.set(new Set([grupo]));
    else if (section === 'administracion') this.abiertos.set(new Set([ADMINISTRACION]));
  }

  protected alternar(grupo: string): void {
    this.abiertos.update((actuales) => {
      const nuevos = new Set(actuales);
      if (nuevos.has(grupo)) nuevos.delete(grupo);
      else nuevos.add(grupo);
      return nuevos;
    });
  }
}
