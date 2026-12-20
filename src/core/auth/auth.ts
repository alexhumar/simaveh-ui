import { computed, readonly, ref, shallowRef } from 'vue';
import { login as loginApi, me } from '../../api/generated/endpoints/auth/auth';
import type { EntitySet } from '../../api/generated/entities';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import type { RespuestaLogin } from '../../api/generated/model/respuestaLogin';
import { queryClient } from '../../app/query-client';
import { ENTITIES, altaDesdePadrePara, puedeBorrar, puedeCrear, puedeModificar } from '../../entities/registry';
import { alInvalidarSesion, borrarSesion, escucharOtrasPestanas, guardarSesion, leerSesion } from './session';

/**
 * Sesion de la aplicacion: login/logout, cuenta actual, reaccion ante un token rechazado por la API y sincronizacion
 * con las otras pestañas. El estado es unico y vive en este modulo; los componentes lo leen con `useAuth()`.
 * Al cambiar de cuenta se vacia la cache de TanStack Query, para no mezclar datos.
 */
const cuenta = shallowRef<Cuenta | null>(null);
/** Hay token guardado: se valida con /auth/me antes de mostrar la aplicacion. */
const cargando = ref(false);

/** Permisos por operacion de la cuenta actual, derivados del contrato (x-simaveh-roles). */
const permisos = computed(() => {
  const roles: readonly string[] = cuenta.value?.roles ?? [];
  return {
    // El nombre del rol sale del contrato (enum generado por orval), no se escribe a mano.
    esAdmin: roles.includes(CuentaRolesItem.Administrador),
    /** Puede crear (suelto o desde un padre): boton "Nuevo". */
    puedeCrear: (set: EntitySet) => puedeCrear(ENTITIES[set], roles),
    /** Alta desde el padre que corresponde usar (si no puede crear suelto). */
    altaDesdePadre: (set: EntitySet) => altaDesdePadrePara(ENTITIES[set], roles),
    /** Editar y cambiar relaciones ($ref). */
    puedeModificar: (set: EntitySet) => puedeModificar(ENTITIES[set], roles),
    puedeBorrar: (set: EntitySet) => puedeBorrar(ENTITIES[set], roles),
    /** Puede crear o modificar: lo que la cuenta gestiona (menu "Mis datos", totales del inicio). */
    puedeGestionar: (set: EntitySet) => puedeCrear(ENTITIES[set], roles) || puedeModificar(ENTITIES[set], roles),
  };
});

let validacion: Promise<void> | undefined;
let alCerrar: () => void = () => {};

/** Registra que hacer cuando se cierra una sesion abierta (el router vuelve al login). */
export function alCerrarSesion(callback: () => void) {
  alCerrar = callback;
}

function cerrarSesion() {
  const habiaCuenta = cuenta.value !== null;
  borrarSesion();
  queryClient.clear();
  cuenta.value = null;
  if (habiaCuenta) alCerrar();
}

/**
 * Valida el token guardado y empieza a escuchar a las otras pestañas. La primera llamada hace el trabajo; las
 * siguientes devuelven la misma promesa (la esperan los guards del router).
 */
export function iniciarAuth(): Promise<void> {
  validacion ??= iniciar();
  return validacion;
}

async function iniciar() {
  alInvalidarSesion(cerrarSesion);
  // Otra pestaña cerro sesion: se cierra aca. Inicio sesion (o la renovo): se lee la cuenta con el token nuevo.
  escucharOtrasPestanas((sesion) => {
    if (!sesion) {
      cerrarSesion();
      return;
    }
    me()
      .then((nueva) => {
        // Puede ser otra cuenta: no reutilizar datos cacheados.
        queryClient.clear();
        cuenta.value = nueva;
      })
      .catch(cerrarSesion);
  });
  if (!leerSesion()) return;
  cargando.value = true;
  try {
    cuenta.value = await me();
  } catch {
    cerrarSesion();
  } finally {
    cargando.value = false;
  }
}

async function login(usuario: string, password: string) {
  const respuesta = await loginApi({ usuario, password });
  queryClient.clear();
  actualizarSesion(respuesta);
}

/**
 * Reemplaza la sesion por una nueva emitida por la API (ej. al cambiar la contrasena, que invalida el token
 * anterior). No vacia la cache: es la misma cuenta.
 */
function actualizarSesion(respuesta: RespuestaLogin) {
  guardarSesion({ token: respuesta.token, expiraEn: respuesta.expiraEn });
  cuenta.value = respuesta.cuenta;
}

/** Cuenta de la sesion, o null si no hay sesion (solo lectura: se cambia con login, logout y actualizarSesion). */
const cuentaActual = computed(() => cuenta.value);

export const useAuth = () => ({
  cuenta: cuentaActual,
  cargando: readonly(cargando),
  permisos,
  login,
  logout: cerrarSesion,
  actualizarSesion,
});
