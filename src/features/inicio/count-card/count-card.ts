import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import type { EntitySet } from '../../../api/generated/entities';
import { ICONO_GRUPO } from '../../../shared/ui/menu-icons';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import { ENTITIES, entityPath } from '../../../entities/registry';
import { injectEntityList } from '../../entities/data/entity-queries';

/** Total de un entity set, con link al listado. */
@Component({
  selector: 'app-count-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCard, RouterLink, TablerIconComponent, ApiErrorAlert],
  templateUrl: './count-card.html',
  styleUrl: './count-card.css',
})
export class CountCard {
  readonly set = input.required<EntitySet>();
  protected readonly definition = computed(() => ENTITIES[this.set()]);
  protected readonly icono = computed(() => ICONO_GRUPO[this.definition().group]);
  protected readonly ruta = computed(() => entityPath(this.set()));
  // $top=0 + $count=true: solo el total.
  protected readonly lista = injectEntityList(this.set, () => ({ $top: 0, $count: true }));
}
