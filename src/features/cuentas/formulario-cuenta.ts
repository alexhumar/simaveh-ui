import { z } from 'zod';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import type { SolicitudAltaCuenta } from '../../api/generated/model/solicitudAltaCuenta';
import type { SolicitudModificacionCuenta } from '../../api/generated/model/solicitudModificacionCuenta';
import type { EntityRef } from '../entities/EntitySelect.vue';

/** Reglas, valores iniciales y cuerpos de la API del formulario de una cuenta (alta o edicion). */

export const ROLES = Object.values(CuentaRolesItem);

/**
 * Schema del formulario. La persona vinculada es un Usuario existente (selector) o uno nuevo que la API crea en el
 * mismo paso; con rol Usuario es obligatoria (la API tambien lo exige). Usuario y contraseña solo se cargan en el alta.
 */
export function schemaCuenta(esAlta: boolean) {
  return (
    z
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
      })
  );
}

export type CuentaForm = z.infer<ReturnType<typeof schemaCuenta>>;

/**
 * Valores iniciales: los de la cuenta en una edicion, o los de un alta (rol Usuario, persona existente). La persona
 * ya vinculada se muestra como "Usuario #id" hasta que se carga su nombre.
 */
export function valoresIniciales(cuenta?: Cuenta): CuentaForm {
  const usuarioId = cuenta?.usuarioId ?? undefined;
  return {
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
}

/** Lo que comparten el alta y la modificacion: email, rol y persona (existente o nueva). */
function datosComunes(v: CuentaForm) {
  const nueva = v.rol === CuentaRolesItem.Usuario && v.modoPersona === 'nueva';
  const { nombre, apellido, numeroDocumento } = v;
  return {
    email: v.email || null,
    rol: v.rol,
    usuarioId: !nueva && v.persona ? Number(v.persona.key) : null,
    nuevoUsuario: nueva ? { nombre, apellido, numeroDocumento } : undefined,
  };
}

export const cuerpoAlta = (v: CuentaForm): SolicitudAltaCuenta => ({
  ...datosComunes(v),
  usuario: v.usuario,
  password: v.password,
});

export const cuerpoModificacion = (v: CuentaForm): SolicitudModificacionCuenta => ({
  ...datosComunes(v),
  bloqueada: v.bloqueada,
});
