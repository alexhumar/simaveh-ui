/**
 * Generado por orval a partir de openapi/simaveh.json. No editar a mano.
 */
import type { Usuario } from './usuario';

/**
 * Cuerpo del alta o la edicion de Usuario: sus propiedades y, como enlaces, sus relaciones simples, que se guardan junto con la entidad.
 */
export type UsuarioEscritura = Usuario & {
  /** Enlace a la entidad de TipoDocumento (TipoDocumento): su URL, por ejemplo .../<Set>(1). */
  'TipoDocumento@odata.bind'?: string;
};
