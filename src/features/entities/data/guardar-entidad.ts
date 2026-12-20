import { computed } from 'vue';
import { useRouter } from 'vue-router';
import type { EntitySet } from '../../../api/generated/entities';
import { notificar } from '../../../core/notificaciones';
import { concordar, entityPath, fieldLabel, type EntityDefinition } from '../../../entities/registry';
import type { AltaDesdePadre, EntityKey, FieldMeta } from '../../../entities/types';
import type { EntityRef } from '../EntitySelect.vue';
import { referenciasCambiadas, type RelacionFormulario } from './campos-formulario';
import { ReferenceAssignmentError, useSaveEntity } from './entity-queries';

/** Nombres de las relaciones que no se pudieron asignar despues de guardar. */
export const nombresFallidos = (error: ReferenceAssignmentError) =>
  error.failed.map((f) => fieldLabel(f.navigation)).join(', ');

interface OpcionesGuardado {
  definition: EntityDefinition;
  /** Clave del registro en una edicion; sin ella, es un alta. */
  entityKey?: EntityKey;
  /** Alta a traves del padre, si la cuenta no puede crear suelto. */
  alta?: AltaDesdePadre;
  fields: FieldMeta[];
  relaciones: RelacionFormulario[];
}

/**
 * Guardado del formulario generico: los campos (POST, alta desde el padre o PATCH) y despues las relaciones que
 * cambiaron (`$ref`). Al terminar notifica y va al detalle. Si un alta se guardo pero fallo alguna relacion, sigue en
 * la edicion del registro creado y avisa cual falto.
 */
export function useGuardarEntidad({ definition, entityKey, alta, fields, relaciones }: OpcionesGuardado) {
  const router = useRouter();
  const esEdicion = entityKey !== undefined;
  const detalle = (key: EntityKey) => entityPath(definition.set, key);

  const guardado = useSaveEntity(definition.set);
  const errorRelaciones = computed(() => {
    const error = guardado.error.value;
    return error instanceof ReferenceAssignmentError ? error : null;
  });
  const errorApi = computed(() => errorRelaciones.value?.failed[0]?.error ?? guardado.error.value);

  function guardar(valores: Record<string, unknown>) {
    const padre = alta ? (valores[alta.navegacionHijo] as EntityRef | null) : null;
    guardado.mutate(
      {
        key: entityKey,
        data: Object.fromEntries(fields.map((f) => [f.name, valores[f.name]])),
        references: referenciasCambiadas(relaciones, valores, alta?.navegacionHijo),
        crearDesde:
          alta && padre
            ? { setPadre: alta.setPadre as EntitySet, clavePadre: padre.key, navegacionPadre: alta.navegacionPadre }
            : undefined,
      },
      {
        onSuccess: (key) => {
          notificar(`${definition.singular} ${concordar(definition, esEdicion ? 'actualizad' : 'cread')}.`);
          void router.push(detalle(key));
        },
        onError: (error) => {
          if (!(error instanceof ReferenceAssignmentError) || esEdicion) return;
          const guardada = `${definition.singular} ${concordar(definition, 'guardad')}`;
          notificar(`${guardada}. No se pudo asignar: ${nombresFallidos(error)}.`);
          void router.replace(`${detalle(error.key)}/editar`);
        },
      },
    );
  }

  return { guardar, guardando: guardado.isPending, errorRelaciones, errorApi };
}
