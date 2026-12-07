import {
  Anchor,
  Button,
  Group,
  Pagination,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePermisos } from '../../auth/AuthContext';
import { NotFound } from '../../components/NotFound';
import { ApiErrorAlert, PageLoader } from '../../components/QueryState';
import {
  displayEntity,
  entityPath,
  fieldLabel,
  formatValue,
  keyOf,
  searchFieldsOf,
  searchFilter,
  type EntityDefinition,
} from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import { useEntityList } from './hooks';
import { useEntityRoute } from './useEntityRoute';
import { TAMANIOS_PAGINA, estadoDesdeListado, useEstadoListado } from './useEstadoListado';

interface Column {
  name: string;
  label: string;
  sortable: boolean;
  render: (entity: EntityRecord) => string;
}

function columnsOf(definition: EntityDefinition): Column[] {
  const fieldColumns: Column[] = definition.fields.map((f) => ({
    name: f.name,
    label: fieldLabel(f.name),
    sortable: true,
    render: (e) => formatValue(e[f.name], f),
  }));
  const navColumns: Column[] = definition.navigations
    .filter((n) => !n.collection)
    .map((n) => ({
      name: n.name,
      label: fieldLabel(n.name),
      sortable: false,
      render: (e) => displayEntity(e[n.name] as EntityRecord | null, n.targetType),
    }));
  // Id primero, luego campos y relaciones simples.
  const all = [...fieldColumns, ...navColumns].sort((a, b) => Number(b.name === 'Id') - Number(a.name === 'Id'));
  if (!definition.listColumns) return all;
  return definition.listColumns.map((name) => all.find((c) => c.name === name)).filter((c): c is Column => !!c);
}

export function EntityListPage() {
  const { definition } = useEntityRoute();
  if (!definition) return <NotFound />;
  // key: remonta la lista al cambiar de entidad desde el menu.
  return <EntityList key={definition.set} definition={definition} />;
}

function EntityList({ definition }: { definition: EntityDefinition }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { puedeCrear } = usePermisos();
  // Busqueda, pagina, filas y orden viven en la URL (ver useEstadoListado); el texto se aplica con debounce.
  const { busqueda, pagina, tam, orden, setBusqueda, setPagina, setTam, alternarOrden } = useEstadoListado(definition);
  const [busquedaAplicada] = useDebouncedValue(busqueda, 300);

  const columns = useMemo(() => columnsOf(definition), [definition]);
  const expand = definition.navigations.filter((n) => !n.collection && columns.some((c) => c.name === n.name));
  const top = Number(tam);
  const { data, error, isPending, isFetching } = useEntityList(definition.set, {
    $top: top,
    $skip: (pagina - 1) * top,
    $count: true,
    $filter: searchFilter(definition, busquedaAplicada),
    $orderby: [`${orden.field}${orden.desc ? ' desc' : ''}`],
    $expand: expand.length ? expand.map((n) => n.name) : undefined,
  });

  const total = data?.['@odata.count'] ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / top));
  // Pagina que ya no existe (URL vieja, o se borro el ultimo registro de la ultima): pasar a la ultima.
  const fueraDeRango = data !== undefined && total > 0 && pagina > totalPages;
  useEffect(() => {
    if (fueraDeRango) setPagina(totalPages, true);
  }, [fueraDeRango, totalPages, setPagina]);
  const canSearch = searchFieldsOf(definition).length > 0 || definition.key.kind === 'number';
  const sortIndicator = (field: string) => (orden.field === field ? (orden.desc ? ' ▼' : ' ▲') : '');

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={2}>{definition.plural}</Title>
        {puedeCrear(definition.set) && (
          <Button component={Link} to={`${entityPath(definition.set)}/nueva`}>
            {definition.femenino ? 'Nueva' : 'Nuevo'} {definition.singular.toLowerCase()}
          </Button>
        )}
      </Group>

      <Group>
        {canSearch && (
          <TextInput
            placeholder={searchFieldsOf(definition).length ? 'Buscar...' : 'Buscar por Id...'}
            value={busqueda}
            onChange={(e) => setBusqueda(e.currentTarget.value)}
            aria-label={`Buscar ${definition.plural.toLowerCase()}`}
            style={{ flex: 1 }}
          />
        )}
        <Select
          data={TAMANIOS_PAGINA}
          value={tam}
          onChange={(v) => v && setTam(v)}
          w={90}
          ml="auto"
          aria-label="Filas por página"
          allowDeselect={false}
        />
      </Group>

      {error && <ApiErrorAlert error={error} title={`No se pudieron cargar ${definition.plural.toLowerCase()}`} />}
      {isPending ? (
        <PageLoader />
      ) : (
        <Table.ScrollContainer minWidth={600}>
          <Table striped highlightOnHover style={{ opacity: isFetching ? 0.6 : 1 }}>
            <Table.Thead>
              <Table.Tr>
                {columns.map((c) => (
                  <Table.Th key={c.name}>
                    {c.sortable ? (
                      <UnstyledButton fw={700} fz="sm" onClick={() => alternarOrden(c.name)}>
                        {c.label}
                        {sortIndicator(c.name)}
                      </UnstyledButton>
                    ) : (
                      c.label
                    )}
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data?.value?.map((entity) => {
                const key = keyOf(definition, entity);
                return (
                  <Table.Tr
                    key={String(key)}
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(entityPath(definition.set, key), { state: estadoDesdeListado(search) })}
                  >
                    {columns.map((c, i) => (
                      <Table.Td key={c.name}>
                        {/* La primera columna es un link: navegable con teclado y abrible en otra pestaña. */}
                        {i === 0 ? (
                          <Anchor
                            component={Link}
                            to={entityPath(definition.set, key)}
                            state={estadoDesdeListado(search)}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {c.render(entity)}
                          </Anchor>
                        ) : (
                          c.render(entity)
                        )}
                      </Table.Td>
                    ))}
                  </Table.Tr>
                );
              })}
              {data?.value?.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={columns.length}>
                    <Text c="dimmed" ta="center" py="md">
                      {busqueda ? 'No hay resultados para la búsqueda.' : 'Todavía no hay registros.'}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}

      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {total} {total === 1 ? definition.singular.toLowerCase() : definition.plural.toLowerCase()}
        </Text>
        <Pagination total={totalPages} value={Math.min(pagina, totalPages)} onChange={setPagina} />
      </Group>
    </Stack>
  );
}
