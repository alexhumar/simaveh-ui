import { formatISO } from 'date-fns';
import { describe, expect, it } from 'vitest';
import { destinosBusqueda, listSearchFilter, placeholderBusqueda } from './busqueda';
import { ENTITIES, searchFilter, type EntityDefinition } from './registry';

const NS = 'SiMaVeh.Domain.Models';
const clausulas = (filtro: string | undefined) => filtro?.split(' or ') ?? [];

describe('listSearchFilter', () => {
  it('sin texto no filtra', () => {
    expect(listSearchFilter(ENTITIES.Marcas, '   ')).toBeUndefined();
  });

  it('busca el texto en los campos propios y en los que muestran las relaciones simples', () => {
    expect(listSearchFilter(ENTITIES.GruposModelo, 'Peu')).toBe(
      "(contains(tolower(Nombre),'peu')) or (contains(tolower(Marca/Nombre),'peu'))",
    );
  });

  it('en una relacion a un tipo abstracto usa un cast por cada tipo concreto', () => {
    expect(clausulas(listSearchFilter(ENTITIES.ServiciosReparadores, 'AB1'))).toContain(
      `(contains(tolower(Vehiculo/${NS}.Automovil/Patente),'ab1'))`,
    );
    const mantenimientos = clausulas(listSearchFilter(ENTITIES.Mantenimientos, 'filtro'));
    expect(mantenimientos).toContain(`(contains(tolower(Recambio/${NS}.Repuesto/CodigoIdentificador),'filtro'))`);
    expect(mantenimientos).toContain(`(contains(tolower(Recambio/${NS}.Kit/Nombre),'filtro'))`);
  });

  it('un entero busca igualdad en los campos numericos (enteros y decimales), con o sin puntos de miles', () => {
    const automoviles = clausulas(listSearchFilter(ENTITIES.Automoviles, '2020'));
    expect(automoviles).toContain('(AnioFabricacion eq 2020)');
    expect(automoviles).toContain('(Kilometraje eq 2020)');
    expect(automoviles).toContain('(Id eq 2020)');
    expect(automoviles).toContain("(contains(tolower(Patente),'2020'))");
    expect(clausulas(listSearchFilter(ENTITIES.Automoviles, '1.500'))).toContain('(Kilometraje eq 1500)');
    // Los numeros de las relaciones que se muestran en la columna tambien (Direccion: Calle y NumeroCalle).
    expect(clausulas(listSearchFilter(ENTITIES.EntidadesReparadoras, '742'))).toContain(
      '(Direccion/NumeroCalle eq 742)',
    );
  });

  it('un texto que no es entero no compara numeros', () => {
    for (const texto of ['15,5', '1.50', '-3', '12a'])
      expect(listSearchFilter(ENTITIES.Automoviles, texto)).not.toMatch(/ eq /);
  });

  it('una fecha dd/mm/aaaa busca ese dia en los campos de fecha, propios y de las relaciones', () => {
    const desde = formatISO(new Date(2026, 11, 20));
    const hasta = formatISO(new Date(2026, 11, 21));
    const servicios = clausulas(listSearchFilter(ENTITIES.ServiciosReparadores, '20/12/2026'));
    expect(servicios).toContain(`(FechaInicio ge ${desde} and FechaInicio lt ${hasta})`);
    expect(servicios).toContain(`(FechaFin ge ${desde} and FechaFin lt ${hasta})`);
    expect(clausulas(listSearchFilter(ENTITIES.Mantenimientos, '20/12/2026'))).toContain(
      `(ServicioReparador/FechaInicio ge ${desde} and ServicioReparador/FechaInicio lt ${hasta})`,
    );
    // Un dia y mes de un digito, y el fin de mes.
    expect(clausulas(listSearchFilter(ENTITIES.TiposCambio, '1/3/2026'))).toContain(
      `(Fecha ge ${formatISO(new Date(2026, 2, 1))} and Fecha lt ${formatISO(new Date(2026, 2, 2))})`,
    );
    expect(listSearchFilter(ENTITIES.TiposCambio, '31/12/2026')).toContain(formatISO(new Date(2027, 0, 1)));
  });

  it('una fecha invalida solo se busca como texto', () => {
    expect(listSearchFilter(ENTITIES.ServiciosReparadores, '31/02/2026')).not.toMatch(/ ge /);
    expect(listSearchFilter(ENTITIES.ServiciosReparadores, '20/12/26')).not.toMatch(/ ge /);
  });

  it('escapa las comillas simples', () => {
    expect(listSearchFilter(ENTITIES.Localidades, "O'Higgins")).toContain(
      "contains(tolower(Partido/Nombre),'o''higgins')",
    );
  });

  it('no busca en enums, booleanos ni colecciones', () => {
    const rutas = destinosBusqueda(ENTITIES.Mantenimientos).map((d) => d.ruta);
    expect(rutas).not.toContain('Accion');
    expect(destinosBusqueda(ENTITIES.Marcas).map((d) => d.ruta)).toEqual(['Nombre', 'Id']);
  });

  it('respeta las columnas elegidas en la config', () => {
    const conColumnas: EntityDefinition = { ...ENTITIES.GruposModelo, listColumns: ['Nombre'] };
    expect(listSearchFilter(conColumnas, 'peu')).toBe("(contains(tolower(Nombre),'peu'))");
  });

  it('sin donde buscar el texto no da resultados', () => {
    const soloId: EntityDefinition = {
      ...ENTITIES.Marcas,
      fields: ENTITIES.Marcas.fields.filter((f) => f.name === 'Id'),
    };
    expect(listSearchFilter(soloId, 'abc')).toBe('false');
    expect(listSearchFilter(soloId, '3')).toBe('(Id eq 3)');
  });
});

describe('placeholderBusqueda', () => {
  it('Buscar... si hay texto donde buscar, propio o de una relacion', () => {
    expect(placeholderBusqueda(ENTITIES.Marcas)).toBe('Buscar...');
    // Sin campos de texto propios, pero con la relacion Neumatico (Modelo).
    expect(placeholderBusqueda(ENTITIES.PresionesNeumatico)).toBe('Buscar...');
  });

  it('por Id, o por numero o fecha, si no hay texto', () => {
    const soloId: EntityDefinition = {
      ...ENTITIES.Marcas,
      fields: ENTITIES.Marcas.fields.filter((f) => f.name === 'Id'),
    };
    expect(placeholderBusqueda(soloId)).toBe('Buscar por Id...');
    expect(placeholderBusqueda({ ...ENTITIES.PresionesNeumatico, navigations: [] })).toBe(
      'Buscar por número o fecha...',
    );
    expect(placeholderBusqueda({ ...soloId, key: { name: 'Id', kind: 'string' }, fields: [] })).toBeUndefined();
  });
});

describe('searchFilter (selectores)', () => {
  it('no busca por relaciones ni por fechas', () => {
    expect(searchFilter(ENTITIES.GruposModelo, 'peu')).toBe("(contains(tolower(Nombre),'peu'))");
    expect(searchFilter(ENTITIES.ServiciosReparadores, '20/12/2026')).toBe('false');
  });
});
