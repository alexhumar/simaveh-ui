import { BreakpointObserver } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconMenu2 from '@tabler/icons-angular/icons/IconMenu2';
import { filter, map } from 'rxjs';
import { version as versionUi } from '../../package.json';
import { injectGetVersion } from '../api/generated/endpoints/version/version';
import { AuthService } from '../auth/auth.service';
import { CuentaMenu } from '../features/auth/cuenta-menu';
import { Alert } from './alert';
import { ColorSchemeToggle } from './color-scheme-toggle';
import { Logo } from './logo';
import { MenuNavegacion } from './menu-navegacion';

/** Debajo de este ancho el menu lateral se oculta y se abre con el boton del header. */
const MOVIL = '(max-width: 767.98px)';

const sinQuery = (url: string) => url.split(/[?#]/)[0] ?? '/';

@Component({
  selector: 'app-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButton,
    MatIconButton,
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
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
  private readonly router = inject(Router);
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
  protected readonly menuAbierto = signal(false);
  protected readonly pathname = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => sinQuery(e.urlAfterRedirects)),
    ),
    { initialValue: sinQuery(this.router.url) },
  );
  /** Rol Usuario sin persona vinculada: la API no le muestra datos propios ni le deja crear. */
  protected readonly sinVinculo = computed(() => {
    const cuenta = this.auth.cuenta();
    return cuenta != null && !this.auth.permisos().esAdmin && cuenta.usuarioId == null;
  });

  /** El dialogo se carga al abrirse (arrastra zod, que no hace falta en el bundle inicial). */
  protected async abrirCambioPassword(): Promise<void> {
    const { CambiarPasswordDialog } = await import('../features/auth/cambiar-password-dialog');
    this.dialog.open(CambiarPasswordDialog, { width: '440px' });
  }
}
