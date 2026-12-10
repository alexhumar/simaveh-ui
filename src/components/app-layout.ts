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
  template: `
    <header>
      <div class="lado">
        @if (movil()) {
          <button matIconButton type="button" aria-label="Abrir menú" (click)="menuAbierto.set(!menuAbierto())">
            <tabler-icon [icon]="IconMenu2" [size]="20" aria-hidden="true" />
          </button>
        }
        <a routerLink="/" class="marca">
          <app-logo [size]="28" />
          <span>SiMaVeh</span>
        </a>
      </div>
      <div class="lado">
        <span class="version tenue"
          >UI v{{ versionUi }}
          @if (version.data(); as v) {
            · API v{{ v.version }}
          }
        </span>
        <app-color-scheme-toggle />
        <app-cuenta-menu (cambiarPassword)="abrirCambioPassword()" />
      </div>
    </header>

    <mat-sidenav-container class="contenedor">
      <mat-sidenav
        class="navbar"
        [mode]="movil() ? 'over' : 'side'"
        [opened]="!movil() || menuAbierto()"
        (closedStart)="menuAbierto.set(false)"
      >
        <app-menu-navegacion [pathname]="pathname()" (navegar)="menuAbierto.set(false)" />
      </mat-sidenav>
      <mat-sidenav-content>
        <main>
          @if (sinVinculo()) {
            <app-alert color="orange" title="Cuenta sin persona vinculada">
              Tu cuenta no está vinculada a un Usuario del sistema, así que no vas a ver ni poder cargar vehículos,
              services ni mantenimientos. Pedile a un administrador que la vincule.
            </app-alert>
          }
          @if (auth.cuenta()?.debeCambiarPassword) {
            <app-alert color="yellow" title="Cambiá tu contraseña">
              <div class="group-between">
                <span>
                  La contraseña de esta cuenta fue asignada por un administrador (o es la inicial). Te recomendamos
                  cambiarla.
                </span>
                <button matButton="tonal" type="button" (click)="abrirCambioPassword()">Cambiar contraseña</button>
              </div>
            </app-alert>
          }
          <router-outlet />
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    :host {
      display: block;
    }
    header {
      position: fixed;
      inset: 0 0 auto 0;
      z-index: 3;
      height: 56px;
      padding: 0 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--mat-sys-surface);
      border-bottom: 1px solid var(--mat-sys-outline-variant);
    }
    .lado {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .marca {
      display: flex;
      align-items: center;
      gap: 8px;
      color: inherit;
      text-decoration: none;
      font-size: 1.375rem;
      font-weight: 700;
    }
    .version {
      font-size: 0.75rem;
    }
    @media (max-width: 575.98px) {
      .version {
        display: none;
      }
    }
    .contenedor {
      position: fixed;
      inset: 56px 0 0 0;
      background: transparent;
    }
    .navbar {
      width: 270px;
      background: var(--mat-sys-surface);
      border-right: 1px solid var(--mat-sys-outline-variant);
      border-radius: 0;
    }
    main {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px;
    }
  `,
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
