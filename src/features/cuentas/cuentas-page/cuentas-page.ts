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
import { injectDeleteCuenta, injectListCuentas } from '../../../api/generated/endpoints/cuentas/cuentas';
import { getListUsuarioQueryOptions } from '../../../api/generated/endpoints/usuarios/usuarios';
import type { Cuenta } from '../../../api/generated/model/cuenta';
import { Notificaciones } from '../../../core/notificaciones';
import { AuthService } from '../../../core/auth/auth.service';
import { Badge } from '../../../shared/ui/badge/badge';
import { ConfirmarDialog, type ConfirmarDialogData } from '../../../shared/ui/confirmar-dialog/confirmar-dialog';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { PageLoader } from '../../../shared/ui/page-loader/page-loader';
import { SinAcceso } from '../../../shared/ui/sin-acceso/sin-acceso';
import { displayEntity, displayFieldsOf, entityPath } from '../../../entities/registry';
import type { EntityRecord } from '../../../entities/types';
import { CuentaFormDialog } from '../cuenta-form-dialog/cuenta-form-dialog';
import { RestablecerPasswordDialog } from '../restablecer-password-dialog/restablecer-password-dialog';
import { refrescarCuentas } from '../refrescar-cuentas';
import { TAMANIO_PAGINA_API } from '../../../api/generated/entities';

/** La API devuelve a lo sumo TAMANIO_PAGINA_API elementos por respuesta: los ids se piden en tandas de ese tamaño. */
const TANDA = TAMANIO_PAGINA_API;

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
  templateUrl: './cuentas-page.html',
  styleUrl: './cuentas-page.css',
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
  private readonly nombres = computed(() => {
    const nombres = new Map<number, string>();
    for (const resultado of this.usuarios()) {
      for (const usuario of resultado.data()?.value ?? []) {
        if (usuario.Id != null) nombres.set(usuario.Id, displayEntity(usuario as EntityRecord, 'Usuario'));
      }
    }
    return nombres;
  });

  /** Cuentas con su persona vinculada ya resuelta (link y nombre). */
  protected readonly filas = computed(() => {
    const nombres = this.nombres();
    return (this.cuentas.data() ?? []).map((cuenta) => ({
      cuenta,
      persona:
        cuenta.usuarioId != null
          ? {
              ruta: entityPath('Usuarios', cuenta.usuarioId),
              nombre: nombres.get(cuenta.usuarioId) ?? `Usuario #${cuenta.usuarioId}`,
            }
          : null,
    }));
  });

  /** Alta (sin cuenta) o edicion. Cada apertura arranca con el formulario limpio. */
  protected abrirFormulario(cuenta?: Cuenta): void {
    this.dialog.open(CuentaFormDialog, { data: { cuenta }, width: '520px' });
  }

  protected abrirRestablecer(cuenta: Cuenta): void {
    this.dialog.open(RestablecerPasswordDialog, { data: { cuenta } });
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
      .open(ConfirmarDialog, { data })
      .afterClosed()
      .subscribe((eliminada) => {
        if (eliminada) this.notificaciones.show('Cuenta eliminada.');
      });
  }
}
