import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconKey from '@tabler/icons-angular/icons/IconKey';
import IconLogout from '@tabler/icons-angular/icons/IconLogout';
import { AuthService } from '../../auth/auth.service';

/** Menú de la cuenta en el header: usuario y rol, cambiar contraseña, cerrar sesión. */
@Component({
  selector: 'app-cuenta-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDivider, MatMenu, MatMenuItem, MatMenuTrigger, TablerIconComponent],
  template: `
    @if (auth.cuenta(); as cuenta) {
      <button type="button" class="avatar" aria-label="Cuenta" [matMenuTriggerFor]="menu">{{ iniciales() }}</button>
      <mat-menu #menu="matMenu" xPosition="before">
        <div class="etiqueta">{{ cuenta.usuario }} · {{ cuenta.roles.join(', ') || 'sin rol' }}</div>
        <button mat-menu-item type="button" (click)="cambiarPassword.emit()">
          <tabler-icon [icon]="IconKey" [size]="16" aria-hidden="true" />
          <span>Cambiar contraseña</span>
        </button>
        <mat-divider />
        <button mat-menu-item type="button" class="item-peligro" (click)="auth.logout()">
          <tabler-icon [icon]="IconLogout" [size]="16" aria-hidden="true" />
          <span>Cerrar sesión</span>
        </button>
      </mat-menu>
    }
  `,
  styles: `
    .avatar {
      width: 38px;
      height: 38px;
      border: none;
      border-radius: 50%;
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
      font: inherit;
      font-weight: 700;
      font-size: 0.875rem;
      cursor: pointer;
    }
    .avatar:focus-visible {
      outline: 2px solid var(--mat-sys-primary);
      outline-offset: 2px;
    }
    .etiqueta {
      padding: 8px 16px 4px;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--texto-tenue);
    }
    .mat-mdc-menu-item tabler-icon {
      margin-right: 12px;
    }
  `,
})
export class CuentaMenu {
  protected readonly auth = inject(AuthService);
  readonly cambiarPassword = output();
  protected readonly IconKey = IconKey;
  protected readonly IconLogout = IconLogout;
  /** Iniciales del usuario (hasta dos palabras), como el avatar con nombre. */
  protected readonly iniciales = computed(() =>
    (this.auth.cuenta()?.usuario ?? '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join(''),
  );
}
