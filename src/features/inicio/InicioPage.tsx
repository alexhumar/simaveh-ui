import { Card, Group, SimpleGrid, Stack, Text, ThemeIcon } from '@mantine/core';
import { Link } from 'react-router-dom';
import type { EntitySet } from '../../api/generated/entities';
import { useAuth, usePermisos } from '../../auth/AuthContext';
import { ICONO_GRUPO } from '../../components/menuIcons';
import { PageHeader } from '../../components/PageHeader';
import { ApiErrorAlert } from '../../components/QueryState';
import { ENTITIES, entityPath } from '../../entities/registry';
import { useEntityList } from '../entities/hooks';
import { ProximosMantenimientosCard } from './ProximosMantenimientosCard';

const DESTACADAS: EntitySet[] = [
  'Automoviles',
  'Mantenimientos',
  'ServiciosReparadores',
  'Reparadores',
  'Repuestos',
  'Marcas',
];

export function InicioPage() {
  const { cuenta } = useAuth();
  const { esAdmin, puedeGestionar } = usePermisos();
  // El rol Usuario ve solo lo que gestiona; el administrador, todas las destacadas.
  const visibles = DESTACADAS.filter((set) => esAdmin || puedeGestionar(set));
  // Sin persona vinculada no hay vehiculos propios (el layout ya lo avisa): no se muestran los avisos.
  const conAvisos = esAdmin || cuenta?.usuarioId != null;

  return (
    <Stack>
      <PageHeader title="Inicio" description={<Text c="dimmed">Hola, {cuenta?.usuario}.</Text>} />
      {conAvisos && <ProximosMantenimientosCard />}
      <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }}>
        {visibles.map((set) => (
          <CountCard key={set} set={set} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}

function CountCard({ set }: { set: EntitySet }) {
  // $top=0 + $count=true: solo el total.
  const { data, error } = useEntityList(set, { $top: 0, $count: true });
  const definition = ENTITIES[set];
  if (error) return <ApiErrorAlert error={error} title={`No se pudo cargar ${definition.plural.toLowerCase()}`} />;
  const Icono = ICONO_GRUPO[definition.group];
  return (
    <Card component={Link} to={entityPath(set)}>
      <Group gap="md" wrap="nowrap">
        <ThemeIcon variant="light" size={42} radius="md">
          <Icono size={24} stroke={1.6} aria-hidden="true" />
        </ThemeIcon>
        <div>
          <Text size="sm" c="dimmed">
            {definition.plural}
          </Text>
          <Text size="xl" fw={700} style={{ fontVariantNumeric: 'tabular-nums' }}>
            {data?.['@odata.count'] ?? '—'}
          </Text>
        </div>
      </Group>
    </Card>
  );
}
