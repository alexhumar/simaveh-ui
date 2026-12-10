import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { PageLoader } from '../components/query-state';

/** Raiz: mientras se valida el token guardado, solo un indicador de carga. */
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, PageLoader],
  template: `
    @if (auth.cargando()) {
      <app-page-loader class="pantalla" />
    }
    <router-outlet />
  `,
  styles: `
    .pantalla {
      height: 100vh;
      align-items: center;
    }
  `,
})
export class App {
  protected readonly auth = inject(AuthService);
}
