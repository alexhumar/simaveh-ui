import { Injectable } from '@angular/core';
import { BaseRouteReuseStrategy, type ActivatedRouteSnapshot } from '@angular/router';

const mismosParametros = (a: ActivatedRouteSnapshot, b: ActivatedRouteSnapshot) => {
  const claves = new Set([...Object.keys(a.params), ...Object.keys(b.params)]);
  return [...claves].every((k) => a.params[k] === b.params[k]);
};

/**
 * Por defecto Angular reutiliza el componente de la ruta cuando solo cambian sus parametros (ej. de `/marcas` a
 * `/modelos-vehiculo`, o de un detalle a otro). Las pantallas genericas arman su estado a partir de la entidad y la
 * clave, asi que se vuelven a crear: cada entidad arranca limpia. Cambiar solo la query string (busqueda, pagina,
 * orden del listado) sigue reutilizando el componente.
 */
@Injectable()
export class RecrearAlCambiarParametros extends BaseRouteReuseStrategy {
  override shouldReuseRoute(futuro: ActivatedRouteSnapshot, actual: ActivatedRouteSnapshot): boolean {
    return futuro.routeConfig === actual.routeConfig && mismosParametros(futuro, actual);
  }
}
