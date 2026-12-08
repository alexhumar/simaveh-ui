import { Anchor, Badge, Card, Group, ScrollArea, Stack, Table, Text, Title, Tooltip } from '@mantine/core';
import dayjs from 'dayjs';
import { Link } from 'react-router-dom';
import { useListProximosMantenimientos } from '../../api/generated/endpoints/proximos-mantenimientos/proximos-mantenimientos';
import { EstadoProximoMantenimiento } from '../../api/generated/model/estadoProximoMantenimiento';
import type { ProximoMantenimiento } from '../../api/generated/model/proximoMantenimiento';
import { Patente } from '../../components/Patente';
import { ApiErrorAlert, PageLoader } from '../../components/QueryState';
import { entityPath } from '../../entities/registry';

const kilometros = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

const ESTADOS: Partial<Record<EstadoProximoMantenimiento, { texto: string; color: string }>> = {
  [EstadoProximoMantenimiento.Vencido]: { texto: 'Vencido', color: 'red' },
  [EstadoProximoMantenimiento.Proximo]: { texto: 'Próximo', color: 'yellow' },
};

/**
 * Repuestos vencidos o por vencer de los vehiculos de la cuenta (el administrador ve los de todos).
 * La API los calcula y los ordena por urgencia; aca solo se muestran los vencidos y los proximos.
 */
export function ProximosMantenimientosCard() {
  const { data, error, isPending } = useListProximosMantenimientos();
  const avisos = (data ?? []).filter((p) => p.estado !== EstadoProximoMantenimiento.AlDia);
  const vencidos = avisos.filter((p) => p.estado === EstadoProximoMantenimiento.Vencido).length;
  const proximos = avisos.length - vencidos;

  return (
    <Card>
      <Group justify="space-between" mb="sm">
        <Title order={4}>Próximos mantenimientos</Title>
        {avisos.length > 0 && (
          <Text size="sm" c="dimmed">
            {plural(vencidos, 'vencido', 'vencidos')} · {plural(proximos, 'próximo', 'próximos')}
          </Text>
        )}
      </Group>
      {isPending ? (
        <PageLoader />
      ) : error ? (
        <ApiErrorAlert error={error} title="No se pudieron calcular los próximos mantenimientos" />
      ) : avisos.length === 0 ? (
        <Text c="dimmed">Todo al día 👍</Text>
      ) : (
        <ScrollArea.Autosize mah={440}>
          <Table.ScrollContainer minWidth={560}>
            <Table striped verticalSpacing="xs">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Estado</Table.Th>
                  <Table.Th>Repuesto</Table.Th>
                  <Table.Th>Vehículo</Table.Th>
                  <Table.Th>Vencimiento</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {avisos.map((p) => (
                  <FilaAviso key={`${p.vehiculoId}-${p.repuestoId}`} aviso={p} />
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </ScrollArea.Autosize>
      )}
    </Card>
  );
}

function FilaAviso({ aviso }: { aviso: ProximoMantenimiento }) {
  const estado = ESTADOS[aviso.estado];
  return (
    <Table.Tr>
      <Table.Td>{estado && <Badge color={estado.color}>{estado.texto}</Badge>}</Table.Td>
      <Table.Td>
        <Anchor component={Link} to={entityPath('Repuestos', aviso.repuestoId)} size="sm">
          {aviso.targetMantenimiento ?? aviso.repuesto}
        </Anchor>
        <Group gap={6}>
          {aviso.targetMantenimiento && (
            <Text size="xs" c="dimmed">
              {aviso.repuesto}
            </Text>
          )}
          {aviso.sinHistorial && (
            <Tooltip
              multiline
              w={260}
              label="No hay un reemplazo registrado: se calcula desde 0 km y el año de fabricación del vehículo."
            >
              <Badge size="xs" variant="outline" color="gray">
                Sin historial
              </Badge>
            </Tooltip>
          )}
        </Group>
      </Table.Td>
      <Table.Td>
        <Anchor
          component={Link}
          to={entityPath('Automoviles', aviso.vehiculoId)}
          aria-label={`Automóvil ${aviso.vehiculo}`}
        >
          <Patente valor={aviso.vehiculo} />
        </Anchor>
      </Table.Td>
      <Table.Td>
        <Stack gap={0}>
          {aviso.kilometrosRestantes != null && <Text size="sm">{textoKilometros(aviso.kilometrosRestantes)}</Text>}
          {aviso.diasRestantes != null && (
            <Text size="sm">
              {textoDias(aviso.diasRestantes)}
              {aviso.fechaVencimiento && (
                <Text span size="xs" c="dimmed">
                  {' '}
                  ({dayjs(aviso.fechaVencimiento).format('DD/MM/YYYY')})
                </Text>
              )}
            </Text>
          )}
        </Stack>
      </Table.Td>
    </Table.Tr>
  );
}

function plural(n: number, singular: string, varios: string) {
  return `${n} ${n === 1 ? singular : varios}`;
}

function textoKilometros(restantes: number) {
  if (restantes > 0) return `Faltan ${kilometros.format(restantes)} km`;
  if (restantes === 0) return 'Llegó al kilometraje';
  return `Excedido en ${kilometros.format(-restantes)} km`;
}

function textoDias(restantes: number) {
  if (restantes === 0) return 'Vence hoy';
  if (restantes === 1) return 'Vence mañana';
  if (restantes > 1) return `Vence en ${restantes} días`;
  return restantes === -1 ? 'Venció ayer' : `Venció hace ${-restantes} días`;
}
