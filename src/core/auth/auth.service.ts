import { HttpClient } from '@angular/common/http';
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QueryClient } from '@tanstack/angular-query';
import { login as loginApi, me } from '../../api/generated/endpoints/auth/auth';
import type { EntitySet } from '../../api/generated/entities';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import type { RespuestaLogin } from '../../api/generated/model/respuestaLogin';
import { ENTITIES, altaDesdePadrePara, puedeBorrar, puedeCrear, puedeModificar } from '../../entities/registry';
import { RenovadorSesion } from './renovador-sesion';
import { alInvalidarSesion, borrarSesion, escucharOtrasPestanas, guardarSesion, leerSesion, sesionDe } from './session';

const SIN_ROLES: string[] = [];

/**
 * Sesion de la aplicacion: login/logout, cuenta actual, reaccion ante una sesion que la API ya no acepta y
 * sincronizacion con las otras pestañas. Al cambiar de cuenta se vacia la cache de TanStack Query (no mezclar datos).
 * La renovacion del token de acceso la hace el interceptor (`RenovadorSesion`), sin pasar por aca.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly queryClient = inject(QueryClient);
  private readonly router = inject(Router);
  private readonly renovador = inject(RenovadorSesion);

  private readonly cuentaActual = signal<Cuenta | null>(null);
  /** Hay sesion guardada: se valida con /auth/me (renovandola si hace falta) antes de mostrar la aplicacion. */
  private readonly validando = signal(leerSesion() !== null);
  private readonly validacion: Promise<void>;

  /** Cuenta de la sesion, o null si no hay sesion. */
  readonly cuenta = this.cuentaActual.asReadonly();
  /** Validando el token guardado al iniciar la aplicacion. */
  readonly cargando = this.validando.asReadonly();

  /**
   * Roles de la cuenta actual y permisos por operacion derivados del contrato (x-simaveh-roles).
   * Se recalcula solo cuando cambia la cuenta.
   */
  readonly permisos = computed(() => {
    const roles = this.cuentaActual()?.roles ?? SIN_ROLES;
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
      /** Puede crear o modificar: lo que la cuenta gestiona (menu "Mis datos", tarjetas del inicio). */
      puedeGestionar: (set: EntitySet) => puedeCrear(ENTITIES[set], roles) || puedeModificar(ENTITIES[set], roles),
    };
  });

  constructor() {
    alInvalidarSesion(() => this.cerrarSesion());
    this.validacion = leerSesion()
      ? me(this.http)
          .then((cuenta) => this.cuentaActual.set(cuenta))
          .catch(() => this.cerrarSesion())
          .finally(() => this.validando.set(false))
      : Promise.resolve();

    // Otra pestaña cerro sesion: se cierra aca. Renovo la sesion de la misma cuenta: nada que hacer (el interceptor lee
    // el token nuevo). Inicio sesion con otra cuenta: se lee la cuenta con el token nuevo.
    const dejarDeEscuchar = escucharOtrasPestanas((sesion) => {
      if (!sesion) {
        this.cerrarSesion();
        return;
      }
      if (sesion.cuentaId === this.cuentaActual()?.id) return;
      me(this.http)
        .then((nueva) => {
          // Puede ser otra cuenta: no reutilizar datos cacheados.
          this.queryClient.clear();
          this.cuentaActual.set(nueva);
        })
        .catch(() => this.cerrarSesion());
    });

    inject(DestroyRef).onDestroy(() => {
      alInvalidarSesion(undefined);
      dejarDeEscuchar();
    });
  }

  /** Se resuelve cuando termina de validarse el token guardado al iniciar (lo esperan los guards). */
  esperarValidacion(): Promise<void> {
    return this.validacion;
  }

  async login(usuario: string, password: string): Promise<void> {
    const respuesta = await loginApi({ usuario, password }, this.http);
    this.queryClient.clear();
    this.actualizarSesion(respuesta);
  }

  /** Cierra la sesion y revoca su token de refresco en la API. */
  logout(): void {
    const sesion = leerSesion();
    if (sesion) this.renovador.revocar(sesion.tokenRefresco);
    this.cerrarSesion();
  }

  /**
   * Reemplaza la sesion por una nueva emitida por la API (ej. al cambiar la contrasena, que invalida los tokens
   * anteriores). No vacia la cache: es la misma cuenta.
   */
  actualizarSesion(respuesta: RespuestaLogin): void {
    guardarSesion(sesionDe(respuesta));
    this.cuentaActual.set(respuesta.cuenta);
  }

  /**
   * Cierra la sesion. Si habia una cuenta y se estaba en una pantalla protegida (logout, token rechazado por la
   * API, cierre en otra pestaña), vuelve al login recordando a donde se estaba.
   */
  private cerrarSesion(): void {
    const habiaCuenta = this.cuentaActual() !== null;
    borrarSesion();
    this.queryClient.clear();
    this.cuentaActual.set(null);
    const actual = this.router.url;
    if (habiaCuenta && !actual.startsWith('/login'))
      void this.router.navigateByUrl(rutaLogin(actual), { replaceUrl: true });
  }
}

/** Login recordando a donde se queria ir (`/login?volver=...`), salvo desde el inicio. */
export function rutaLogin(volver: string): string {
  return volver === '/' ? '/login' : `/login?volver=${encodeURIComponent(volver)}`;
}
