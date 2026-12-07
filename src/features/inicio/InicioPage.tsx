import { Card, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import type { EntitySet } from '../../api/generated/entities';
import { useAuth, usePermisos } from '../../auth/AuthContext';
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
      <div>
        <Title order={2}>Inicio</Title>
        <Text c="dimmed">Hola, {cuenta?.usuario}.</Text>
      </div>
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
  if (error) return <ApiErrorAlert error={error} title={`No se pudo cargar ${ENTITIES[set].plural.toLowerCase()}`} />;
  return (
    <Card withBorder component={Link} to={entityPath(set)}>
      <Text size="sm" c="dimmed">
        {ENTITIES[set].plural}
      </Text>
      <Text size="xl" fw={700}>
        {data?.['@odata.count'] ?? '—'}
      </Text>
    </Card>
  );
}
