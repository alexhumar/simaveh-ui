<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query';
import { computed, watch } from 'vue';
import { z } from 'zod';
import { useCreateCuenta, useUpdateCuenta } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import { notificar } from '../../core/notificaciones';
import { displayEntity } from '../../entities/registry';
import CampoPassword from '../../shared/forms/CampoPassword.vue';
import CampoTexto from '../../shared/forms/CampoTexto.vue';
import Interruptor from '../../shared/forms/Interruptor.vue';
import Segmentado from '../../shared/forms/Segmentado.vue';
import Selector from '../../shared/forms/Selector.vue';
import { useFormulario, type CampoEnlazado } from '../../shared/forms/formulario';
import Boton from '../../shared/ui/Boton.vue';
import Dialogo from '../../shared/ui/Dialogo.vue';
import ErrorApi from '../../shared/ui/ErrorApi.vue';
import { POLITICA_PASSWORD } from '../auth/politica-password';
import EntitySelect, { type EntityRef } from '../entities/EntitySelect.vue';
import { useEntity } from '../entities/data/entity-queries';
import { refrescarCuentas } from './refrescar-cuentas';

/** Alta (sin `cuenta`) o edición de una cuenta. La persona vinculada es un Usuario del dominio. */
const props = defineProps<{ cuenta?: Cuenta }>();
const emit = defineEmits<{ cerrar: [] }>();

const ROLES = Object.values(CuentaRolesItem);
const OPCIONES_ROL = ROLES.map((r) => ({ value: r, label: r }));
const MODOS = [
  { value: 'existente' as const, label: 'Persona existente' },
  { value: 'nueva' as const, label: 'Crear persona nueva' },
];

const { cuenta } = props;
const esAlta = !cuenta;
const usuarioId = cuenta?.usuarioId ?? undefined;

const schema = z
  .object({
    usuario: z.string().trim(),
    // Opcional: vacio o un email valido.
    email: z
      .string()
      .trim()
      .refine((v) => v === '' || z.email().safeParse(v).success, 'Ingresá un email válido.'),
    password: z.string(),
    confirmacion: z.string(),
    rol: z.enum(ROLES as [CuentaRolesItem, ...CuentaRolesItem[]]),
    bloqueada: z.boolean(),
    // Persona vinculada: un Usuario existente (selector) o uno nuevo que la API crea en el mismo paso.
    modoPersona: z.enum(['existente', 'nueva']),
    persona: z.custom<EntityRef | null>(() => true),
    nombre: z.string().trim(),
    apellido: z.string().trim(),
    numeroDocumento: z.string().trim(),
  })
  // Reglas que dependen del modo, sobre los valores ya recortados: un texto con solo espacios cuenta como vacio.
  .superRefine((v, ctx) => {
    const exigir = (campo: keyof typeof v, message: string) => {
      if (!v[campo]) ctx.addIssue({ code: 'custom', path: [campo], message });
    };
    // Una cuenta de rol Usuario tiene que quedar vinculada a una persona (la API tambien lo exige).
    if (v.rol === CuentaRolesItem.Usuario) {
      if (v.modoPersona === 'nueva') {
        exigir('nombre', 'Ingresá el nombre.');
        exigir('apellido', 'Ingresá el apellido.');
        exigir('numeroDocumento', 'Ingresá el documento.');
      } else exigir('persona', 'Una cuenta con rol Usuario tiene que estar vinculada a una persona.');
    }
    if (!esAlta) return;
    exigir('usuario', 'Ingresá el usuario.');
    exigir('password', 'Ingresá la contraseña.');
    if (v.password !== v.confirmacion)
      ctx.addIssue({ code: 'custom', path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });
  });
type CuentaForm = z.infer<typeof schema>;

const inicial: CuentaForm = {
  usuario: cuenta?.usuario ?? '',
  email: cuenta?.email ?? '',
  password: '',
  confirmacion: '',
  rol: (cuenta?.roles[0] as CuentaRolesItem | undefined) ?? CuentaRolesItem.Usuario,
  bloqueada: cuenta?.bloqueada ?? false,
  modoPersona: 'existente',
  persona: usuarioId !== undefined ? { set: 'Usuarios', key: usuarioId, label: `Usuario #${usuarioId}` } : null,
  nombre: '',
  apellido: '',
  numeroDocumento: '',
};
const { modelo, campo, enviar } = useFormulario({ inicial, schema, alEnviar: guardar });
/** El selector es generico (texto o null); sus opciones son los roles y no se puede vaciar. */
const campoRol = () => campo('rol') as unknown as CampoEnlazado<string | null>;

const requierePersona = computed(() => modelo.rol === CuentaRolesItem.Usuario);

// La persona ya vinculada se muestra con su nombre en cuanto se carga (si no se eligio otra mientras tanto).
const { data: vinculado } = useEntity('Usuarios', usuarioId);
watch(
  vinculado,
  (data) => {
    if (data && usuarioId !== undefined && modelo.persona?.key === usuarioId)
      modelo.persona = { set: 'Usuarios', key: usuarioId, label: displayEntity(data, 'Usuario') };
  },
  { immediate: true },
);

const queryClient = useQueryClient();
const crear = useCreateCuenta();
const modificar = useUpdateCuenta();
const { error, isPending } = esAlta ? crear : modificar;

function guardar(v: CuentaForm) {
  const nueva = v.rol === CuentaRolesItem.Usuario && v.modoPersona === 'nueva';
  const { nombre, apellido, numeroDocumento } = v;
  const comunes = {
    email: v.email || null,
    rol: v.rol,
    usuarioId: !nueva && v.persona ? Number(v.persona.key) : null,
    nuevoUsuario: nueva ? { nombre, apellido, numeroDocumento } : undefined,
  };
  const alTerminar = {
    onSuccess: async () => {
      await refrescarCuentas(queryClient);
      notificar(esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.');
      emit('cerrar');
    },
  };
  if (cuenta) modificar.mutate({ id: cuenta.id, data: { ...comunes, bloqueada: v.bloqueada } }, alTerminar);
  else crear.mutate({ data: { ...comunes, usuario: v.usuario, password: v.password } }, alTerminar);
}
</script>

<template>
  <Dialogo :titulo="cuenta ? `Editar cuenta ${cuenta.usuario}` : 'Nueva cuenta'" :ancho="540" @cerrar="emit('cerrar')">
    <form class="pila" novalidate @submit.prevent="enviar">
      <CampoTexto v-if="esAlta" v-bind="campo('usuario')" etiqueta="Usuario" autocomplete="off" requerido />
      <CampoTexto v-bind="campo('email')" etiqueta="Email" type="email" />
      <template v-if="esAlta">
        <CampoPassword
          v-bind="campo('password')"
          etiqueta="Contraseña inicial"
          autocomplete="new-password"
          requerido
          :ayuda="`${POLITICA_PASSWORD} El titular deberá cambiarla.`"
        />
        <CampoPassword
          v-bind="campo('confirmacion')"
          etiqueta="Repetir contraseña"
          autocomplete="new-password"
          requerido
        />
      </template>
      <Selector v-bind="campoRol()" etiqueta="Rol" :opciones="OPCIONES_ROL" requerido />

      <Segmentado v-if="requierePersona" v-bind="campo('modoPersona')" etiqueta="Persona vinculada" :opciones="MODOS" />
      <div v-if="requierePersona && modelo.modoPersona === 'nueva'" class="persona">
        <CampoTexto v-bind="campo('nombre')" etiqueta="Nombre" requerido />
        <CampoTexto v-bind="campo('apellido')" etiqueta="Apellido" requerido />
        <CampoTexto v-bind="campo('numeroDocumento')" etiqueta="Documento" requerido />
      </div>
      <EntitySelect
        v-else
        v-bind="campo('persona')"
        etiqueta="Persona vinculada (Usuario)"
        :sets="['Usuarios']"
        :requerido="requierePersona"
        :placeholder="requierePersona ? 'Elegí una persona' : 'Sin vincular'"
      />
      <p class="tenue chico">
        {{
          requierePersona
            ? 'La cuenta ve y gestiona solo los datos de esta persona (sus vehículos, services y mantenimientos).'
            : 'Opcional para administradores.'
        }}
      </p>

      <Interruptor v-if="cuenta" v-bind="campo('bloqueada')" etiqueta="Bloqueada (no puede iniciar sesión)" />
      <ErrorApi v-if="error" :error="error" titulo="No se pudo guardar" />
      <div class="acciones">
        <Boton variante="secundario" @click="emit('cerrar')">Cancelar</Boton>
        <Boton type="submit" :cargando="isPending">Guardar</Boton>
      </div>
    </form>
  </Dialogo>
</template>

<style scoped>
.persona {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}
</style>
