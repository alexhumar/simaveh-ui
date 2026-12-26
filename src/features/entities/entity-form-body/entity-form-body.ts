import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import {
  FormField,
  FormRoot,
  form,
  required,
  validate,
  validateStandardSchema,
  type FieldTree,
  type SchemaPath,
} from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconX from '@tabler/icons-angular/icons/IconX';
import { z } from 'zod';
import type { EntitySet } from '../../../api/generated/entities';
import { CAMPOS_SIN_MILES } from '../../../entities/config';
import { Notificaciones } from '../../../core/notificaciones';
import { AuthService } from '../../../core/auth/auth.service';
import { Alert } from '../../../shared/ui/alert/alert';
import { PageHeader, type Miga } from '../../../shared/ui/page-header/page-header';
import { ApiErrorAlert } from '../../../shared/ui/api-error-alert/api-error-alert';
import {
  ENTITIES,
  concordar,
  displayEntity,
  entityPath,
  enumLabel,
  fieldLabel,
  keyOf,
  setOfEntity,
  textoNuevo,
  type EntityDefinition,
} from '../../../entities/registry';
import type { EntityKey, EntityRecord, FieldMeta, NavigationMeta } from '../../../entities/types';
import { isoALocal } from '../../../lib/fechas';
import { mensajeError } from '../../../shared/forms/mensaje-error';
import { Numero } from '../../../shared/forms/numero';
import { EntitySelect, type EntityRef } from '../entity-select/entity-select';
import { ReferenceAssignmentError, injectSaveEntity } from '../data/entity-queries';
import { REQUIRED, errorComparacion, faltaAlMenosUno, fieldSchema, mensajeAlMenosUno } from './reglas';

type Valores = Record<string, unknown>;
type Relaciones = Record<string, EntityRef | null>;

/** Modelo del formulario: los campos de la entidad y sus relaciones simples (que se guardan aparte, con `$ref`). */
interface Modelo {
  campos: Valores;
  relaciones: Relaciones;
}

/** Campos editables: la clave numerica la asigna la API; la de texto se carga solo en el alta. */
const editableFields = (definition: EntityDefinition, isEdit: boolean) =>
  definition.fields.filter((f) => f.name !== definition.key.name || (definition.key.kind === 'string' && !isEdit));

function valorInicial(field: FieldMeta, entity?: EntityRecord) {
  const valor = entity?.[field.name];
  if (field.kind === 'datetime') return isoALocal(valor as string | null | undefined);
  if (valor != null) return valor;
  if (field.kind === 'boolean') return false;
  return field.kind === 'string' ? '' : null;
}

function relacionesIniciales(navigations: NavigationMeta[], entity?: EntityRecord): Relaciones {
  return Object.fromEntries(
    navigations.map((n) => {
      const related = entity?.[n.name] as EntityRecord | null | undefined;
      const set = related ? setOfEntity(related, n.targetSets) : undefined;
      return [
        n.name,
        related && set
          ? { set, key: keyOf(ENTITIES[set], related), label: displayEntity(related, n.targetType) }
          : null,
      ];
    }),
  );
}

export const assignableNavigations = (definition: EntityDefinition) =>
  definition.navigations.filter((n) => !n.collection && n.canSet);

/**
 * Relaciones simples que se muestran en el formulario. Para quien no es administrador, las que apuntan a una persona
 * se limitan a su propio Usuario (la API rechaza cualquier otra), y el dueño de un vehículo no se elige: lo asigna la API.
 */
function navegacionesDelFormulario(definition: EntityDefinition, esAdmin: boolean): NavigationMeta[] {
  const navegaciones = assignableNavigations(definition);
  if (esAdmin) return navegaciones;
  return navegaciones
    .filter((n) => !(n.targetSets.length === 1 && n.targetSets[0] === 'Usuarios'))
    .map((n) => (n.targetSets.includes('Usuarios') ? { ...n, targetSets: ['Usuarios'] } : n));
}

interface CampoFormulario {
  meta: FieldMeta;
  label: string;
  sinMiles: boolean;
  control: FieldTree<unknown>;
  opciones: { value: string; label: string }[];
}

interface RelacionFormulario {
  nombre: string;
  label: string;
  sets: EntitySet[];
  control: FieldTree<EntityRef | null>;
}

/**
 * Cuerpo del formulario: se crea con la entidad ya cargada (en edicion) y arma campos, schema y relaciones una vez.
 */
@Component({
  selector: 'app-entity-form-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormField,
    FormRoot,
    MatButton,
    MatCard,
    MatError,
    MatFormField,
    MatIconButton,
    MatInput,
    MatLabel,
    MatOption,
    MatProgressSpinner,
    MatSelect,
    MatSlideToggle,
    MatSuffix,
    RouterLink,
    TablerIconComponent,
    Alert,
    ApiErrorAlert,
    EntitySelect,
    Numero,
    PageHeader,
  ],
  templateUrl: './entity-form-body.html',
  styleUrl: './entity-form-body.css',
})
export class EntityFormBody implements OnInit {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly notificaciones = inject(Notificaciones);
  private readonly injector = inject(Injector);

  readonly definition = input.required<EntityDefinition>();
  readonly entityKey = input<EntityKey>();
  readonly entity = input<EntityRecord>();

  protected readonly IconX = IconX;
  protected readonly isEdit = computed(() => this.entityKey() !== undefined);
  /**
   * Alta a traves del padre: si la cuenta no puede crear suelto (ej. un Usuario y un Servicio), la relacion con el
   * padre es obligatoria y el registro se crea ya vinculado (POST /Padre(k)/Navegacion).
   */
  protected readonly alta = computed(() =>
    this.isEdit() ? undefined : this.auth.permisos().altaDesdePadre(this.definition().set),
  );
  protected readonly fields = computed(() => editableFields(this.definition(), this.isEdit()));
  protected readonly navigations = computed(() => {
    const navegaciones = navegacionesDelFormulario(this.definition(), this.auth.permisos().esAdmin);
    const alta = this.alta();
    return alta
      ? navegaciones.map((n) => (n.name === alta.navegacionHijo ? { ...n, targetSets: [alta.setPadre] } : n))
      : navegaciones;
  });
  private readonly schema = computed(() =>
    z.object(
      Object.fromEntries(this.fields().map((f) => [f.name, fieldSchema(f, f.name === this.definition().key.name)])),
    ),
  );

  private readonly modelo = signal<Modelo>({ campos: {}, relaciones: {} });
  /** Se arma al iniciar, cuando ya se conocen la entidad y sus campos (ver ngOnInit). */
  protected formulario!: FieldTree<Modelo>;
  /** Relaciones asignadas al abrir el formulario: solo se guardan las que cambian. */
  private asignadas: Relaciones = {};

  protected readonly save = injectSaveEntity(() => this.definition().set);
  protected readonly errorReferencias = computed(() => {
    const error = this.save.error();
    return error instanceof ReferenceAssignmentError ? error : null;
  });
  protected readonly saveError = computed(() => this.errorReferencias()?.failed[0]?.error ?? this.save.error());

  protected readonly title = computed(() =>
    this.isEdit() ? `Editar ${this.definition().singular.toLowerCase()}` : textoNuevo(this.definition()),
  );
  protected readonly migas = computed(() => {
    const definition = this.definition();
    const migas: Miga[] = [{ label: definition.plural, to: entityPath(definition.set) }];
    const key = this.entityKey();
    if (key !== undefined)
      migas.push({ label: displayEntity(this.entity(), definition.type), to: this.detailPath(key) });
    return migas;
  });
  protected readonly cancelar = computed(() => {
    const key = this.entityKey();
    return key !== undefined ? this.detailPath(key) : entityPath(this.definition().set);
  });

  protected readonly mensajeError = mensajeError;

  /** Campos del formulario, ya armados para la plantilla (se leen despues de `ngOnInit`, que crea los controles). */
  protected readonly campos = computed<CampoFormulario[]>(() =>
    this.fields().map((f) => ({
      meta: f,
      label: fieldLabel(f.name),
      sinMiles: CAMPOS_SIN_MILES.has(f.name),
      control: (this.formulario.campos as unknown as Record<string, FieldTree<unknown>>)[f.name]!,
      opciones: (f.enumValues ?? []).map((v) => ({ value: v, label: enumLabel(v) })),
    })),
  );

  /** Relaciones simples asignables, ya armadas para la plantilla. */
  protected readonly relaciones = computed<RelacionFormulario[]>(() =>
    this.navigations().map((n) => ({
      nombre: n.name,
      label: fieldLabel(n.name),
      sets: n.targetSets as EntitySet[],
      control: (this.formulario.relaciones as unknown as Record<string, FieldTree<EntityRef | null>>)[n.name]!,
    })),
  );

  /** Relaciones que no se pudieron asignar despues de guardar. */
  protected readonly fallidas = computed(() => {
    const error = this.errorReferencias();
    return error ? this.nombresFallidos(error) : '';
  });

  ngOnInit(): void {
    const entity = this.entity();
    const fields = this.fields();
    const navigations = this.navigations();
    const padre = this.alta()?.navegacionHijo;
    this.asignadas = relacionesIniciales(navigations, entity);
    this.modelo.set({
      campos: Object.fromEntries(fields.map((f) => [f.name, valorInicial(f, entity)])),
      relaciones: this.asignadas,
    });
    // Reglas del contrato (ver reglas.ts): las de cada campo en el schema zod; `required` ademas marca el campo como
    // obligatorio (asterisco y aria-required).
    this.formulario = form(
      this.modelo,
      (p) => {
        validateStandardSchema(p.campos, this.schema() as z.ZodType<Valores>);
        const campos = p.campos as unknown as Record<string, SchemaPath<unknown>>;
        for (const f of fields) if (this.requerido(f)) required(campos[f.name]!, { message: REQUIRED });
        // Reglas entre campos del contrato. Van aparte del schema zod para que se vean aunque otro campo tenga errores.
        const porNombre = new Map(fields.map((f) => [f.name, f]));
        for (const f of fields)
          for (const c of f.comparaciones ?? []) {
            const otro = porNombre.get(c.campo);
            if (!otro) continue;
            validate(campos[f.name]!, ({ value, valueOf }) => {
              const message = errorComparacion(f, value(), c, otro, valueOf(campos[otro.name]!));
              return message ? { kind: 'comparacion', message } : undefined;
            });
          }
        // "Al menos uno": el error se muestra en el primero de los campos.
        for (const regla of this.definition().alMenosUno) {
          const presentes = regla.campos.filter((c) => porNombre.has(c));
          if (presentes.length === 0) continue;
          validate(campos[presentes[0]!]!, ({ valueOf }) => {
            const valores = Object.fromEntries(presentes.map((c) => [c, valueOf(campos[c]!)]));
            return faltaAlMenosUno(regla, valores)
              ? { kind: 'alMenosUno', message: mensajeAlMenosUno(regla) }
              : undefined;
          });
        }
        // El padre es obligatorio; una relacion ya asignada, tambien: por diseño no se vacia (no hay DELETE $ref).
        const relaciones = p.relaciones as unknown as Record<string, SchemaPath<EntityRef | null>>;
        for (const n of navigations)
          if (n.name === padre || this.asignadas[n.name]) required(relaciones[n.name]!, { message: REQUIRED });
      },
      { injector: this.injector, submission: { action: async () => this.guardar() } },
    );
  }

  private requerido(field: FieldMeta): boolean {
    return field.name === this.definition().key.name || (!field.nullable && field.kind !== 'boolean');
  }

  private nombresFallidos(error: ReferenceAssignmentError): string {
    return error.failed.map((f) => fieldLabel(f.navigation)).join(', ');
  }

  private detailPath(key: EntityKey): string {
    return entityPath(this.definition().set, key);
  }

  private guardar(): void {
    const alta = this.alta();
    const { campos, relaciones } = this.modelo();
    const padre = alta ? relaciones[alta.navegacionHijo] : null;
    // Los valores salen del schema: texto sin espacios de mas y los opcionales vacios como null.
    const values = this.schema().parse(campos) as Valores;
    const references = this.navigations()
      .filter((n) => n.name !== alta?.navegacionHijo)
      .map((n) => ({ navigation: n.name, value: relaciones[n.name], initial: this.asignadas[n.name] }))
      .filter(({ value, initial }) => value && (value.set !== initial?.set || value.key !== initial?.key))
      .map(({ navigation, value }) => ({ navigation, targetSet: value!.set, targetKey: value!.key }));
    const crearDesde =
      alta && padre
        ? { setPadre: alta.setPadre as EntitySet, clavePadre: padre.key, navegacionPadre: alta.navegacionPadre }
        : undefined;

    const definition = this.definition();
    const isEdit = this.isEdit();
    this.save.mutate(
      { key: this.entityKey(), data: values, references, crearDesde },
      {
        onSuccess: (savedKey) => {
          this.notificaciones.show(`${definition.singular} ${concordar(definition, isEdit ? 'actualizad' : 'cread')}.`);
          void this.router.navigateByUrl(this.detailPath(savedKey));
        },
        onError: (error) => {
          // Alta guardada pero con relaciones pendientes: seguir en la edicion del registro creado.
          if (error instanceof ReferenceAssignmentError && !isEdit) {
            const guardado = `${definition.singular} ${concordar(definition, 'guardad')}`;
            this.notificaciones.show(`${guardado}. No se pudo asignar: ${this.nombresFallidos(error)}.`);
            void this.router.navigateByUrl(`${this.detailPath(error.key)}/editar`, { replaceUrl: true });
          }
        },
      },
    );
  }
}
