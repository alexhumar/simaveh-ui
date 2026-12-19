import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import {
  MatListItem,
  MatListItemIcon,
  MatListItemTitle,
  MatListSubheaderCssMatStyler,
  MatNavList,
} from '@angular/material/list';
import { Router, RouterLink, RouterLinkActive, type IsActiveMatchOptions } from '@angular/router';
import { TablerIconComponent, type TablerIcon } from '@tabler/icons-angular';
import IconHome from '@tabler/icons-angular/icons/IconHome';
import IconShieldLock from '@tabler/icons-angular/icons/IconShieldLock';
import IconUserCircle from '@tabler/icons-angular/icons/IconUserCircle';
import { AuthService } from '../../core/auth/auth.service';
import { ENTITIES, MENU, entityPath } from '../../entities/registry';
import { ICONO_GRUPO } from '../../shared/ui/menu-icons';

interface Enlace {
  to: string;
  label: string;
  icono?: TablerIcon;
  /** Activo solo en esa ruta exacta (Inicio, Mi perfil); el resto, tambien en sus subrutas (detalle, edicion). */
  exacto?: boolean;
}

const IGNORAR = { queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' } as const;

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
  imports: [
    NgTemplateOutlet,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatListSubheaderCssMatStyler,
    MatNavList,
    RouterLink,
    RouterLinkActive,
    TablerIconComponent,
  ],
  templateUrl: './menu-navegacion.html',
  styleUrl: './menu-navegacion.css',
})
export class MenuNavegacion {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly navegar = output();

  protected readonly EXACTO: IsActiveMatchOptions = { paths: 'exact', ...IGNORAR };
  protected readonly SUBRUTAS: IsActiveMatchOptions = { paths: 'subset', ...IGNORAR };
  protected readonly permisos = this.auth.permisos;

  protected readonly inicio: Enlace = { to: '/', label: 'Inicio', icono: IconHome, exacto: true };

  protected readonly grupos: Grupo[] = [
    ...MENU.map(({ group, entities }) => ({
      label: group,
      icono: ICONO_GRUPO[group],
      enlaces: entities.map((e) => ({ to: `/${e.slug}`, label: e.plural })),
    })),
    {
      label: ADMINISTRACION,
      icono: IconShieldLock,
      enlaces: [{ to: '/administracion/cuentas', label: 'Cuentas' }],
    },
  ];

  protected readonly propias = computed<Enlace[]>(() => {
    const { puedeGestionar } = this.permisos();
    const cuenta = this.auth.cuenta();
    const enlaces: Enlace[] = Object.values(ENTITIES)
      .filter((e) => e.set !== 'Usuarios' && puedeGestionar(e.set))
      .sort((a, b) => a.plural.localeCompare(b.plural, 'es'))
      .map((e) => ({ to: `/${e.slug}`, label: e.plural, icono: ICONO_GRUPO[e.group] }));
    if (cuenta?.usuarioId != null)
      enlaces.push({
        to: entityPath('Usuarios', cuenta.usuarioId),
        label: 'Mi perfil',
        icono: IconUserCircle,
        exacto: true,
      });
    return enlaces;
  });

  /** Grupo de la seccion actual: es el que aparece abierto al entrar. */
  protected readonly grupoActual = this.grupos.find((g) =>
    g.enlaces.some((e) => `${this.router.url.split(/[?#]/)[0]}/`.startsWith(`${e.to}/`)),
  )?.label;
}
