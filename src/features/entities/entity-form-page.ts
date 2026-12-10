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
  form,
  required,
  validateStandardSchema,
  type FieldTree,
  type SchemaPath,
} from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';
import IconX from '@tabler/icons-angular/icons/IconX';
import { z } from 'zod';
import type { EntitySet } from '../../api/generated/entities';
import { Notificaciones } from '../../app/notificaciones';
import { AuthService } from '../../auth/auth.service';
import { Alert } from '../../components/alert';
import { DateTimeInput } from '../../components/datetime-input';
import { NotFound } from '../../components/not-found';
import { NumberInput } from '../../components/number-input';
import { PageHeader, type Miga } from '../../components/page-header';
import { ApiErrorAlert, PageLoader } from '../../components/query-state';
import { SinAcceso } from '../../components/sin-acceso';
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
} from '../../entities/registry';
import type { EntityKey, EntityRecord, FieldMeta, NavigationMeta } from '../../entities/types';
import { ErroresAlEnviar, mensajeError } from '../../lib/formularios';
import { EntitySelect, type EntityRef } from './entity-select';
import { ReferenceAssignmentError, injectEntity, injectSaveEntity } from './entity-queries';
import { entityRoute } from './entity-route';

type FormValues = Record<string, unknown>;
type NavValues = Record<string, EntityRef | null>;

const REQUIRED = 'Campo obligatorio.';

/** Campos editables: la clave numerica la asigna la API; la de texto se carga solo en el alta. */
const editableFields = (definition: EntityDefinition, isEdit: boolean) =>
  definition.fields.filter((f) => f.name !== definition.key.name || (definition.key.kind === 'string' && !isEdit));

function fieldSchema(field: FieldMeta, isKey: boolean): z.ZodType {
  switch (field.kind) {
    case 'string': {
      if (isKey || !field.nullable) return z.string({ error: REQUIRED }).trim().min(1, REQUIRED);
      return z
        .string()
        .trim()
        .transform((v) => (v === '' ? null : v))
        .nullable();
    }
    case 'integer':
    case 'decimal': {
      let n = z.number({ error: REQUIRED });
      if (field.kind === 'integer') n = n.int('Debe ser un número entero.');
      if (field.min !== undefined) n = n.min(field.min, `Mínimo ${field.min}.`);
      if (field.max !== undefined) n = n.max(field.max, `Máximo ${field.max}.`);
      return field.nullable ? n.nullable() : n;
    }
    case 'boolean':
      return z.boolean();
    case 'enum': {
      const e = z.enum(field.enumValues as [string, ...string[]], { error: REQUIRED });
      return field.nullable ? e.nullable() : e;
    }
    case 'datetime':
      return field.nullable ? z.string().nullable() : z.string({ error: REQUIRED }).min(1, REQUIRED);
  }
}

function emptyValue(field: FieldMeta) {
  if (field.kind === 'boolean') return false;
  if (field.kind === 'string') return '';
  return null;
}

function toNavValues(navigations: NavigationMeta[], entity?: EntityRecord): NavValues {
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

const assignableNavigations = (definition: EntityDefinition) =>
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

/**
 * Cuerpo del formulario: se crea con la entidad ya cargada (en edicion) y arma campos, schema y relaciones una vez.
 */
@Component({
  selector: 'app-entity-form-body',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ErroresAlEnviar, { provide: ErrorStateMatcher, useExisting: ErroresAlEnviar }],
  imports: [
    FormField,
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
    DateTimeInput,
    EntitySelect,
    NumberInput,
    PageHeader,
  ],
  templateUrl: './entity-form-page.html',
  styles: `
    .formulario {
      max-width: 860px;
    }
    .tarjeta {
      padding: 16px;
    }
    .interruptor {
      padding-top: 16px;
    }
    .divisor {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.75rem;
      color: var(--texto-tenue);
    }
    .divisor::after {
      content: '';
      flex: 1;
      border-top: 1px solid var(--mat-sys-outline-variant);
    }
  `,
})
export class EntityFormBody implements OnInit {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly notificaciones = inject(Notificaciones);
  private readonly errores = inject(ErroresAlEnviar);
  private readonly injector = inject(Injector);

  readonly definition = input.required<EntityDefinition>();
  readonly entityKey = input<EntityKey>();
  readonly entity = input<EntityRecord>();

  protected readonly IconX = IconX;
  protected readonly REQUIRED = REQUIRED;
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

  protected readonly modelo = signal<FormValues>({});
  /** Se arma al iniciar, cuando ya se conocen la entidad y sus campos (ver ngOnInit). */
  protected formulario!: FieldTree<FormValues>;
  protected readonly faltaPadre = signal(false);
  private initialNavs: NavValues = {};
  protected readonly navValues = signal<NavValues>({});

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

  protected mensajeError = mensajeError;
  protected etiqueta = fieldLabel;

  ngOnInit(): void {
    const entity = this.entity();
    const fields = this.fields();
    const schema = this.schema() as z.ZodType<FormValues>;
    this.modelo.set(Object.fromEntries(fields.map((f) => [f.name, entity?.[f.name] ?? emptyValue(f)])));
    // Las reglas salen del schema zod; `required` ademas marca el campo como obligatorio (asterisco y aria-required).
    this.formulario = form(
      this.modelo,
      (p) => {
        validateStandardSchema(p, schema);
        const campos = p as unknown as Record<string, SchemaPath<unknown>>;
        for (const f of fields) if (this.requerido(f)) required(campos[f.name]!, { message: REQUIRED });
      },
      { injector: this.injector },
    );
    this.initialNavs = toNavValues(this.navigations(), entity);
    this.navValues.set(this.initialNavs);
  }

  protected campo(nombre: string): FieldTree<unknown> {
    return (this.formulario as unknown as Record<string, FieldTree<unknown>>)[nombre]!;
  }

  protected esClave(field: FieldMeta): boolean {
    return field.name === this.definition().key.name;
  }

  protected requerido(field: FieldMeta): boolean {
    return this.esClave(field) || (!field.nullable && field.kind !== 'boolean');
  }

  protected opcionesEnum(field: FieldMeta) {
    return (field.enumValues ?? []).map((v) => ({ value: v, label: enumLabel(v) }));
  }

  protected esPadre(navegacion: NavigationMeta): boolean {
    return navegacion.name === this.alta()?.navegacionHijo;
  }

  /** La API no permite quitar una relacion simple ya asignada (no hay DELETE $ref). */
  protected relacionLimpiable(navegacion: NavigationMeta): boolean {
    return !this.initialNavs[navegacion.name] && !this.esPadre(navegacion);
  }

  protected setNav(navegacion: NavigationMeta, valor: EntityRef | null): void {
    this.navValues.update((v) => ({ ...v, [navegacion.name]: valor }));
    if (this.esPadre(navegacion)) this.faltaPadre.set(false);
  }

  protected asSets(sets: string[]): EntitySet[] {
    return sets as EntitySet[];
  }

  protected nombresFallidos(error: ReferenceAssignmentError): string {
    return error.failed.map((f) => fieldLabel(f.navigation)).join(', ');
  }

  private detailPath(key: EntityKey): string {
    return entityPath(this.definition().set, key);
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    this.errores.enviado.set(true);
    if (this.formulario().invalid()) return;

    const alta = this.alta();
    const navValues = this.navValues();
    const padre = alta ? navValues[alta.navegacionHijo] : null;
    if (alta && !padre) {
      this.faltaPadre.set(true);
      return;
    }

    // Los valores salen del schema: texto sin espacios de mas y los opcionales vacios como null.
    const values = this.schema().parse(this.modelo()) as FormValues;
    const references = this.navigations()
      .filter((n) => n.name !== alta?.navegacionHijo)
      .map((n) => ({ navigation: n.name, value: navValues[n.name], initial: this.initialNavs[n.name] }))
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
          this.notificaciones.show({
            color: 'green',
            message: `${definition.singular} ${concordar(definition, isEdit ? 'actualizad' : 'cread')}.`,
          });
          void this.router.navigateByUrl(this.detailPath(savedKey));
        },
        onError: (error) => {
          // Alta guardada pero con relaciones pendientes: seguir en la edicion del registro creado.
          if (error instanceof ReferenceAssignmentError && !isEdit) {
            this.notificaciones.show({
              color: 'yellow',
              title: `${definition.singular} ${concordar(definition, 'guardad')}`,
              message: `No se pudo asignar: ${this.nombresFallidos(error)}.`,
            });
            void this.router.navigateByUrl(`${this.detailPath(error.key)}/editar`, { replaceUrl: true });
          }
        },
      },
    );
  }
}

/** Alta (`/:slug/nueva`) o edicion (`/:slug/:id/editar`) de una entidad. */
@Component({
  selector: 'app-entity-form-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApiErrorAlert, EntityFormBody, NotFound, PageLoader, SinAcceso],
  template: `
    @if (!definition()) {
      <app-not-found />
    } @else if (!permitido()) {
      <app-sin-acceso />
    } @else if (entityKey() === undefined) {
      <app-entity-form-body [definition]="definition()!" />
    } @else if (entity.isPending()) {
      <app-page-loader />
    } @else if (entity.error(); as error) {
      <app-api-error-alert [error]="error" [title]="'No se pudo cargar ' + definition()!.singular.toLowerCase()" />
    } @else {
      <app-entity-form-body [definition]="definition()!" [entityKey]="entityKey()" [entity]="entity.data()" />
    }
  `,
})
export class EntityFormPage {
  private readonly auth = inject(AuthService);

  /** Parametros de la ruta (`/:slug/:id/editar`; sin `id` en el alta). */
  readonly slug = input<string>();
  readonly id = input<string>();

  private readonly ruta = computed(() => entityRoute(this.slug(), this.id()));
  protected readonly definition = computed(() => this.ruta().definition);
  protected readonly entityKey = computed(() => this.ruta().key);
  protected readonly permitido = computed(() => {
    const definition = this.definition();
    if (!definition) return false;
    const { puedeCrear, puedeModificar } = this.auth.permisos();
    return this.entityKey() === undefined ? puedeCrear(definition.set) : puedeModificar(definition.set);
  });

  /** En edicion: la entidad con sus relaciones asignables, para cargar los valores iniciales. */
  protected readonly entity = injectEntity(
    () => this.definition()?.set ?? 'Marcas',
    () => (this.definition() && this.permitido() ? this.entityKey() : undefined),
    () => {
      const definition = this.definition();
      const navigations = definition ? assignableNavigations(definition) : [];
      return { $expand: navigations.length ? navigations.map((n) => n.name) : undefined };
    },
  );
}
