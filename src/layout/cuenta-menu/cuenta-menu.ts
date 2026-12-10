import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconKey from '@tabler/icons-angular/icons/IconKey';
import IconLogout from '@tabler/icons-angular/icons/IconLogout';
import { AuthService } from '../../core/auth/auth.service';

/** Menú de la cuenta en el header: usuario y rol, cambiar contraseña, cerrar sesión. */
@Component({
  selector: 'app-cuenta-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDivider, MatMenu, MatMenuItem, MatMenuTrigger, TablerIconComponent],
  templateUrl: './cuenta-menu.html',
  styleUrl: './cuenta-menu.css',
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
