import { describe, expect, it } from 'vitest';
import {
  ENTITIES,
  altaDesdePadrePara,
  concordar,
  displayEntity,
  entityBySlug,
  entityPath,
  fieldLabel,
  formatKey,
  formatValue,
  humanize,
  parseKey,
  puedeBorrar,
  puedeCrear,
  puedeModificar,
  searchFilter,
  setOfEntity,
  textoNuevo,
} from './registry';
import type { EntityMeta } from './types';

describe('textos', () => {
  it('humaniza PascalCase con tildes del diccionario', () => {
    expect(humanize('NumeroDocumento')).toBe('Número documento');
    expect(humanize('AnioFabricacion')).toBe('Año fabricación');
    expect(humanize('CamionLigero')).toBe('Camión ligero');
  });

  it('respeta las siglas', () => {
    expect(humanize('ViscosidadSAE')).toBe('Viscosidad SAE');
  });

  it('usa FIELD_LABELS antes que humanizar', () => {
    expect(fieldLabel('NumeroCalle')).toBe('Número');
    expect(fieldLabel('Id')).toBe('Id');
  });

  it('concuerda "Nuevo/Nueva" y los participios con el genero', () => {
    expect(textoNuevo(ENTITIES.Marcas)).toBe('Nueva marca');
    expect(textoNuevo(ENTITIES.Automoviles)).toBe('Nuevo automóvil');
    expect(concordar(ENTITIES.Marcas, 'cread')).toBe('creada');
    expect(concordar(ENTITIES.Automoviles, 'eliminad')).toBe('eliminado');
  });
});

describe('rutas y claves', () => {
  it('arma el slug en kebab-case y lo resuelve', () => {
    expect(entityPath('CategoriasMarca')).toBe('/categorias-marca');
    expect(entityPath('Monedas', 'ARS')).toBe('/monedas/ARS');
    expect(entityBySlug('servicios-reparadores')?.set).toBe('ServiciosReparadores');
    expect(entityBySlug('no-existe')).toBeUndefined();
  });

  it('formatea y parsea claves numericas y de texto', () => {
    expect(formatKey(ENTITIES.Marcas, 7)).toBe('7');
    expect(formatKey(ENTITIES.Monedas, "O'X")).toBe("'O''X'");
    expect(parseKey(ENTITIES.Marcas, '7')).toBe(7);
    expect(parseKey(ENTITIES.Monedas, 'ARS')).toBe('ARS');
  });
});

describe('searchFilter', () => {
  it('sin texto no filtra', () => {
    expect(searchFilter(ENTITIES.Marcas, '   ')).toBeUndefined();
  });

  it('busca con contains en los campos de texto', () => {
    expect(searchFilter(ENTITIES.Marcas, 'Peu')).toBe("(contains(tolower(Nombre),'peu'))");
  });

  it('con un numero suma la igualdad por Id', () => {
    expect(searchFilter(ENTITIES.Marcas, '12')).toBe("(contains(tolower(Nombre),'12')) or (Id eq 12)");
  });

  it('escapa las comillas simples', () => {
    expect(searchFilter(ENTITIES.Marcas, "O'Higgins")).toBe("(contains(tolower(Nombre),'o''higgins'))");
  });

  it('sin campos de texto: solo por Id, y un texto no numerico no trae nada', () => {
    expect(searchFilter(ENTITIES.PresionesNeumatico, '3')).toBe('(Id eq 3)');
    expect(searchFilter(ENTITIES.PresionesNeumatico, 'abc')).toBe('false');
  });
});

describe('formatValue', () => {
  it('formatea vacios, booleanos, numeros y enums', () => {
    expect(formatValue(null)).toBe('—');
    expect(formatValue('')).toBe('—');
    expect(formatValue(true, { kind: 'boolean' })).toBe('Sí');
    expect(formatValue(false, { kind: 'boolean' })).toBe('No');
    expect(formatValue(1234.5, { kind: 'decimal' })).toBe('1.234,5');
    expect(formatValue('NoPosee', { kind: 'enum' })).toBe('No posee');
  });

  it('muestra sin separador de miles lo que no es una cantidad', () => {
    for (const name of ['Id', 'AnioFabricacion', 'NumeroCalle'])
      expect(formatValue(2020, { kind: 'integer', name })).toBe('2020');
    expect(formatValue(2020, { kind: 'integer', name: 'Kilometros' })).toBe('2.020');
  });
});

describe('displayEntity y setOfEntity', () => {
  it('usa los campos de presentacion del tipo', () => {
    expect(displayEntity({ Id: 1, Patente: 'AB123CD' }, 'Automovil')).toBe('AB123CD');
    expect(displayEntity({ Id: 1, Nombre: 'Peugeot' }, 'Marca')).toBe('Peugeot');
  });

  it('sin datos para mostrar cae en el Id o en la raya', () => {
    expect(displayEntity({ Id: 4 }, 'Marca')).toBe('#4');
    expect(displayEntity(null, 'Marca')).toBe('—');
  });

  it('resuelve el tipo concreto con @odata.type', () => {
    const persona = { '@odata.type': '#SiMaVeh.Domain.Models.Usuario', Id: 2, Nombre: 'Ana', Apellido: 'Paz' };
    expect(setOfEntity(persona, ['Reparadores', 'Usuarios'])).toBe('Usuarios');
    expect(displayEntity(persona, 'Persona')).toBe('Paz, Ana');
  });

  it('sin @odata.type solo resuelve si hay un unico set candidato', () => {
    expect(setOfEntity({ Id: 1 }, ['Marcas'])).toBe('Marcas');
    expect(setOfEntity({ Id: 1 }, ['Reparadores', 'Usuarios'])).toBeUndefined();
  });
});

describe('permisos', () => {
  const meta = {
    rolesAlta: ['Administrador'],
    rolesModificacion: ['Administrador', 'Usuario'],
    rolesBaja: ['Administrador'],
    altasDesdePadre: [
      { navegacionHijo: 'Vehiculo', setPadre: 'Automoviles', navegacionPadre: 'Servicios', roles: ['Usuario'] },
    ],
  } as unknown as EntityMeta;

  it('el administrador crea suelto y no usa el alta desde el padre', () => {
    expect(puedeCrear(meta, ['Administrador'])).toBe(true);
    expect(altaDesdePadrePara(meta, ['Administrador'])).toBeUndefined();
  });

  it('el usuario crea desde el padre', () => {
    expect(puedeCrear(meta, ['Usuario'])).toBe(true);
    expect(altaDesdePadrePara(meta, ['Usuario'])?.setPadre).toBe('Automoviles');
  });

  it('modificacion y baja segun sus roles', () => {
    expect(puedeModificar(meta, ['Usuario'])).toBe(true);
    expect(puedeBorrar(meta, ['Usuario'])).toBe(false);
    expect(puedeCrear(meta, [])).toBe(false);
  });

  it('los catalogos de solo lectura no los escribe nadie, ni el administrador', () => {
    for (const set of ['EquipamientosAirbags', 'UbicacionesPieza'] as const) {
      const soloLectura = ENTITIES[set];
      expect(soloLectura.rolesAlta).toEqual([]);
      expect(puedeCrear(soloLectura, ['Administrador'])).toBe(false);
      expect(puedeModificar(soloLectura, ['Administrador'])).toBe(false);
      expect(puedeBorrar(soloLectura, ['Administrador'])).toBe(false);
    }
  });
});
