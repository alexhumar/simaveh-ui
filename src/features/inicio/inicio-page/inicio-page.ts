import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import type { EntitySet } from '../../../api/generated/entities';
import { AuthService } from '../../../core/auth/auth.service';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { ProximosMantenimientosCard } from '../proximos-mantenimientos-card/proximos-mantenimientos-card';
import { CountCard } from '../count-card/count-card';

const DESTACADAS: EntitySet[] = [
  'Automoviles',
  'Mantenimientos',
  'ServiciosReparadores',
  'Reparadores',
  'Repuestos',
  'Marcas',
];

@Component({
  selector: 'app-inicio-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHeader, CountCard, ProximosMantenimientosCard],
  templateUrl: './inicio-page.html',
  styleUrl: './inicio-page.css',
})
export class InicioPage {
  protected readonly auth = inject(AuthService);
  /** El rol Usuario ve solo lo que gestiona; el administrador, todas las destacadas. */
  protected readonly visibles = computed(() => {
    const { esAdmin, puedeGestionar } = this.auth.permisos();
    return DESTACADAS.filter((set) => esAdmin || puedeGestionar(set));
  });
  /** Sin persona vinculada no hay vehiculos propios (el layout ya lo avisa): no se muestran los avisos. */
  protected readonly conAvisos = computed(() => this.auth.permisos().esAdmin || this.auth.cuenta()?.usuarioId != null);
}
