import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { QueryClient, injectQueries } from '@tanstack/angular-query';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconDots from '@tabler/icons-angular/icons/IconDots';
import IconKey from '@tabler/icons-angular/icons/IconKey';
import IconPencil from '@tabler/icons-angular/icons/IconPencil';
import IconPlus from '@tabler/icons-angular/icons/IconPlus';
import IconTrash from '@tabler/icons-angular/icons/IconTrash';
import { injectDeleteCuenta, injectListCuentas } from '../../api/generated/endpoints/cuentas/cuentas';
import { getListUsuarioQueryOptions } from '../../api/generated/endpoints/usuarios/usuarios';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { Notificaciones } from '../../app/notificaciones';
import { AuthService } from '../../auth/auth.service';
import { Badge } from '../../components/badge';
import { ConfirmarDialog, type ConfirmarDialogData } from '../../components/confirmar-dialog';
import { PageHeader } from '../../components/page-header';
import { ApiErrorAlert, PageLoader } from '../../components/query-state';
import { SinAcceso } from '../../components/sin-acceso';
import { displayEntity, displayFieldsOf, entityPath } from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import { CuentaFormDialog, RestablecerPasswordDialog, refrescarCuentas } from './cuenta-dialogs';

/** La API devuelve a lo sumo 25 elementos por respuesta: los ids se piden en tandas de ese tamaño. */
const TANDA = 25;

/** Administración de cuentas de acceso (solo administradores; la API lo exige igual). */
@Component({
  selector: 'app-cuentas-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatDivider,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    RouterLink,
    TablerIconComponent,
    ApiErrorAlert,
    Badge,
    PageHeader,
    PageLoader,
    SinAcceso,
  ],
  template: `
    @if (!auth.permisos().esAdmin) {
      <app-sin-acceso />
    } @else {
      <div class="stack">
        <app-page-header title="Cuentas">
          <button acciones matButton="filled" type="button" (click)="abrirFormulario()">
            <tabler-icon [icon]="IconPlus" [size]="18" aria-hidden="true" />
            Nueva cuenta
          </button>
        </app-page-header>

        @if (cuentas.error(); as error) {
          <app-api-error-alert [error]="error" title="No se pudieron cargar las cuentas" />
        }
        @if (cuentas.isPending()) {
          <app-page-loader />
        } @else {
          <div class="tabla-contenedor">
            <table class="tabla rayada resaltar">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Persona vinculada</th>
                  <th>Estado</th>
                  <th class="acciones"></th>
                </tr>
              </thead>
              <tbody>
                @for (c of cuentas.data() ?? []; track c.id) {
                  <tr>
                    <td>
                      {{ c.usuario }}
                      @if (c.id === auth.cuenta()?.id) {
                        <span class="tenue texto-xs"> (vos)</span>
                      }
                    </td>
                    <td>{{ c.email || '—' }}</td>
                    <td>{{ c.roles.join(', ') || '—' }}</td>
                    <td>
                      @if (c.usuarioId != null) {
                        <a [routerLink]="rutaUsuario(c.usuarioId)">{{
                          nombres().get(c.usuarioId) ?? 'Usuario #' + c.usuarioId
                        }}</a>
                      } @else {
                        —
                      }
                    </td>
                    <td>
                      <div class="estado">
                        <app-badge [color]="c.bloqueada ? 'red' : 'green'">{{
                          c.bloqueada ? 'Bloqueada' : 'Activa'
                        }}</app-badge>
                        @if (c.debeCambiarPassword) {
                          <app-badge color="yellow">Debe cambiar contraseña</app-badge>
                        }
                      </div>
                    </td>
                    <td class="acciones">
                      <button
                        matIconButton
                        type="button"
                        [matMenuTriggerFor]="menu"
                        [attr.aria-label]="'Acciones de ' + c.usuario"
                      >
                        <tabler-icon [icon]="IconDots" [size]="18" aria-hidden="true" />
                      </button>
                      <mat-menu #menu="matMenu" xPosition="before">
                        <button mat-menu-item type="button" (click)="abrirFormulario(c)">
                          <tabler-icon [icon]="IconPencil" [size]="16" aria-hidden="true" />
                          <span>Editar</span>
                        </button>
                        <button mat-menu-item type="button" (click)="abrirRestablecer(c)">
                          <tabler-icon [icon]="IconKey" [size]="16" aria-hidden="true" />
                          <span>Restablecer contraseña</span>
                        </button>
                        <mat-divider />
                        <button
                          mat-menu-item
                          type="button"
                          class="item-peligro"
                          [disabled]="c.id === auth.cuenta()?.id"
                          (click)="confirmarBorrado(c)"
                        >
                          <tabler-icon [icon]="IconTrash" [size]="16" aria-hidden="true" />
                          <span>Eliminar</span>
                        </button>
                      </mat-menu>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    }
  `,
  styles: `
    table {
      min-width: 700px;
    }
    th.acciones,
    td.acciones {
      width: 48px;
      padding: 0;
    }
    .estado {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .mat-mdc-menu-item tabler-icon {
      margin-right: 12px;
    }
  `,
})
export class CuentasPage {
  private readonly http = inject(HttpClient);
  private readonly dialog = inject(MatDialog);
  private readonly queryClient = inject(QueryClient);
  private readonly notificaciones = inject(Notificaciones);
  protected readonly auth = inject(AuthService);

  protected readonly IconDots = IconDots;
  protected readonly IconKey = IconKey;
  protected readonly IconPencil = IconPencil;
  protected readonly IconPlus = IconPlus;
  protected readonly IconTrash = IconTrash;

  protected readonly cuentas = injectListCuentas(() => ({ query: { enabled: this.auth.permisos().esAdmin } }));
  private readonly borrar = injectDeleteCuenta();

  /**
   * Texto de cada persona vinculada, con un pedido por tanda (`Id eq 1 or Id eq 2 ...`) en lugar de uno por cuenta.
   * Mientras carga, o si falla, cada fila muestra "Usuario #id".
   */
  private readonly tandas = computed(() => {
    const ids = (this.cuentas.data() ?? []).flatMap((c) => (c.usuarioId != null ? [c.usuarioId] : []));
    const unicos = [...new Set(ids)].sort((a, b) => a - b);
    const tandas: number[][] = [];
    for (let i = 0; i < unicos.length; i += TANDA) tandas.push(unicos.slice(i, i + TANDA));
    return tandas;
  });
  private readonly usuarios = injectQueries(() => ({
    queries: this.tandas().map((tanda) =>
      getListUsuarioQueryOptions(this.http, {
        $filter: tanda.map((id) => `Id eq ${id}`).join(' or '),
        $select: ['Id', ...displayFieldsOf('Usuario')],
      }),
    ),
  }));
  protected readonly nombres = computed(() => {
    const nombres = new Map<number, string>();
    for (const resultado of this.usuarios()) {
      for (const usuario of resultado.data()?.value ?? []) {
        if (usuario.Id != null) nombres.set(usuario.Id, displayEntity(usuario as EntityRecord, 'Usuario'));
      }
    }
    return nombres;
  });

  protected rutaUsuario(id: number): string {
    return entityPath('Usuarios', id);
  }

  /** Alta (sin cuenta) o edicion. Cada apertura arranca con el formulario limpio. */
  protected abrirFormulario(cuenta?: Cuenta): void {
    this.dialog.open(CuentaFormDialog, { data: { cuenta }, width: '520px' });
  }

  protected abrirRestablecer(cuenta: Cuenta): void {
    this.dialog.open(RestablecerPasswordDialog, { data: { cuenta }, width: '440px' });
  }

  protected confirmarBorrado(cuenta: Cuenta): void {
    const data: ConfirmarDialogData = {
      titulo: 'Eliminar cuenta',
      antes: '¿Eliminar la cuenta ',
      destacado: cuenta.usuario,
      despues: '? No podrá volver a iniciar sesión. Los datos del sistema (vehículos, mantenimientos) no se borran.',
      confirmar: 'Eliminar',
      tituloError: 'No se pudo eliminar',
      accion: async () => {
        await this.borrar.mutateAsync({ id: cuenta.id });
        await refrescarCuentas(this.queryClient);
      },
    };
    this.dialog
      .open(ConfirmarDialog, { data, width: '440px' })
      .afterClosed()
      .subscribe((eliminada) => {
        if (eliminada) this.notificaciones.show({ color: 'green', message: 'Cuenta eliminada.' });
      });
  }
}
