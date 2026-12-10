import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconMoon from '@tabler/icons-angular/icons/IconMoon';
import IconSun from '@tabler/icons-angular/icons/IconSun';
import { ColorScheme } from '../app/color-scheme';

/** Alterna entre modo claro y oscuro (ver ColorScheme). */
@Component({
  selector: 'app-color-scheme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconButton, MatTooltip, TablerIconComponent],
  template: `
    <button matIconButton type="button" [matTooltip]="label()" [attr.aria-label]="label()" (click)="esquema.alternar()">
      <tabler-icon [icon]="esquema.esOscuro() ? IconSun : IconMoon" [size]="18" [stroke]="1.8" aria-hidden="true" />
    </button>
  `,
})
export class ColorSchemeToggle {
  protected readonly esquema = inject(ColorScheme);
  protected readonly IconSun = IconSun;
  protected readonly IconMoon = IconMoon;
  protected readonly label = computed(() =>
    this.esquema.esOscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro',
  );
}
