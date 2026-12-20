import { describe, expect, it } from 'vitest';
import { CuentaRolesItem } from '../../api/generated/model/cuentaRolesItem';
import { cuerpoAlta, cuerpoModificacion, schemaCuenta, valoresIniciales, type CuentaForm } from './formulario-cuenta';

const alta = (cambios: Partial<CuentaForm>): CuentaForm => ({
  ...valoresIniciales(),
  usuario: 'ana',
  password: 'secreta123',
  confirmacion: 'secreta123',
  ...cambios,
});
const persona = { set: 'Usuarios' as const, key: 7, label: 'Ana Pérez' };

/** Mensajes de error por campo. */
function errores(esAlta: boolean, valores: CuentaForm) {
  const resultado = schemaCuenta(esAlta).safeParse(valores);
  return resultado.success ? {} : Object.fromEntries(resultado.error.issues.map((i) => [i.path[0], i.message]));
}

describe('schemaCuenta', () => {
  it('alta: usuario, contraseña y confirmacion', () => {
    expect(errores(true, alta({ usuario: '  ', password: '', confirmacion: 'x', persona }))).toEqual({
      usuario: 'Ingresá el usuario.',
      password: 'Ingresá la contraseña.',
      confirmacion: 'Las contraseñas no coinciden.',
    });
  });

  it('rol Usuario: persona existente obligatoria', () => {
    expect(errores(true, alta({}))).toEqual({
      persona: 'Una cuenta con rol Usuario tiene que estar vinculada a una persona.',
    });
    expect(errores(true, alta({ persona }))).toEqual({});
  });

  it('rol Usuario con persona nueva: nombre, apellido y documento', () => {
    expect(errores(true, alta({ modoPersona: 'nueva', nombre: 'Ana', apellido: ' ' }))).toEqual({
      apellido: 'Ingresá el apellido.',
      numeroDocumento: 'Ingresá el documento.',
    });
  });

  it('administrador: sin persona; email vacio o valido', () => {
    const admin = alta({ rol: CuentaRolesItem.Administrador });
    expect(errores(true, admin)).toEqual({});
    expect(errores(true, { ...admin, email: 'no-es-un-email' })).toEqual({ email: 'Ingresá un email válido.' });
  });

  it('edicion: no pide usuario ni contraseña', () => {
    expect(errores(false, { ...valoresIniciales(), persona })).toEqual({});
  });
});

describe('cuerpos de la API', () => {
  it('alta con persona existente', () => {
    const valores = schemaCuenta(true).parse(alta({ persona, email: '' }));
    expect(cuerpoAlta(valores)).toEqual({
      usuario: 'ana',
      password: 'secreta123',
      email: null,
      rol: CuentaRolesItem.Usuario,
      usuarioId: 7,
      nuevoUsuario: undefined,
    });
  });

  it('persona nueva: no manda usuarioId', () => {
    const valores = alta({ modoPersona: 'nueva', nombre: 'Ana', apellido: 'Pérez', numeroDocumento: '30111222' });
    expect(cuerpoModificacion(valores)).toMatchObject({
      usuarioId: null,
      nuevoUsuario: { nombre: 'Ana', apellido: 'Pérez', numeroDocumento: '30111222' },
      bloqueada: false,
    });
  });

  it('administrador: la persona elegida se conserva', () => {
    const valores = alta({ rol: CuentaRolesItem.Administrador, persona });
    expect(cuerpoModificacion(valores).usuarioId).toBe(7);
  });
});

describe('valoresIniciales', () => {
  it('edicion: datos de la cuenta y persona provisoria', () => {
    const valores = valoresIniciales({
      id: 3,
      usuario: 'ana',
      email: 'ana@x.com',
      roles: [CuentaRolesItem.Administrador],
      bloqueada: true,
      usuarioId: 7,
    } as never);
    expect(valores).toMatchObject({ usuario: 'ana', rol: 'Administrador', bloqueada: true });
    expect(valores.persona).toEqual({ set: 'Usuarios', key: 7, label: 'Usuario #7' });
  });
});
