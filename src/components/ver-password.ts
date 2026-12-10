import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconEye from '@tabler/icons-angular/icons/IconEye';
import IconEyeOff from '@tabler/icons-angular/icons/IconEyeOff';

/** Boton para mostrar u ocultar una contraseña; va como `matSuffix` del campo y recibe el input. */
@Component({
  selector: 'app-ver-password',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconButton, TablerIconComponent],
  template: `
    <button
      matIconButton
      type="button"
      [attr.aria-label]="visible() ? 'Ocultar contraseña' : 'Mostrar contraseña'"
      (click)="alternar()"
    >
      <tabler-icon [icon]="visible() ? IconEyeOff : IconEye" [size]="18" aria-hidden="true" />
    </button>
  `,
})
export class VerPassword {
  readonly input = input.required<HTMLInputElement>();
  protected readonly visible = signal(false);
  protected readonly IconEye = IconEye;
  protected readonly IconEyeOff = IconEyeOff;

  protected alternar(): void {
    this.visible.update((v) => !v);
    this.input().type = this.visible() ? 'text' : 'password';
  }
}
