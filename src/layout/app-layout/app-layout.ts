import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconMenu2 from '@tabler/icons-angular/icons/IconMenu2';
import { map } from 'rxjs';
import { version as versionUi } from '../../../package.json';
import { injectGetVersion } from '../../api/generated/endpoints/version/version';
import { AuthService } from '../../core/auth/auth.service';
import { CuentaMenu } from '../cuenta-menu/cuenta-menu';
import { Alert } from '../../shared/ui/alert/alert';
import { ColorSchemeToggle } from '../color-scheme-toggle/color-scheme-toggle';
import { Logo } from '../../shared/ui/logo/logo';
import { MenuNavegacion } from '../menu-navegacion/menu-navegacion';

/** Debajo de este ancho el menu lateral se oculta y se abre con el boton del header. */
const MOVIL = '(max-width: 767.98px)';

@Component({
  selector: 'app-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatIconButton,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatToolbar,
    RouterLink,
    RouterOutlet,
    TablerIconComponent,
    Alert,
    ColorSchemeToggle,
    CuentaMenu,
    Logo,
    MenuNavegacion,
  ],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.css',
})
export class AppLayout {
  private readonly dialog = inject(MatDialog);
  protected readonly auth = inject(AuthService);
  protected readonly version = injectGetVersion();
  protected readonly versionUi = versionUi;
  protected readonly IconMenu2 = IconMenu2;

  protected readonly movil = toSignal(
    inject(BreakpointObserver)
      .observe(MOVIL)
      .pipe(map((estado) => estado.matches)),
    { initialValue: matchMedia(MOVIL).matches },
  );
  /** Rol Usuario sin persona vinculada: la API no le muestra datos propios ni le deja crear. */
  protected readonly sinVinculo = computed(() => {
    const cuenta = this.auth.cuenta();
    return cuenta != null && !this.auth.permisos().esAdmin && cuenta.usuarioId == null;
  });

  /** El dialogo se carga al abrirse (arrastra zod, que no hace falta en el bundle inicial). */
  protected async abrirCambioPassword(): Promise<void> {
    const { CambiarPasswordDialog } =
      await import('../../features/auth/cambiar-password-dialog/cambiar-password-dialog');
    this.dialog.open(CambiarPasswordDialog);
  }
}
