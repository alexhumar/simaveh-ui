import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconMoon from '@tabler/icons-angular/icons/IconMoon';
import IconSun from '@tabler/icons-angular/icons/IconSun';
import { ColorScheme } from '../../core/color-scheme';

/** Alterna entre modo claro y oscuro (ver ColorScheme). */
@Component({
  selector: 'app-color-scheme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconButton, MatTooltip, TablerIconComponent],
  templateUrl: './color-scheme-toggle.html',
})
export class ColorSchemeToggle {
  protected readonly esquema = inject(ColorScheme);
  protected readonly IconSun = IconSun;
  protected readonly IconMoon = IconMoon;
  protected readonly label = computed(() =>
    this.esquema.esOscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro',
  );
}
