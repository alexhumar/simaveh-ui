import { ActionIcon, Anchor, Badge, Button, Group, Menu, Stack, Table, Text } from '@mantine/core';
import IconDots from '@tabler/icons-react/icons/IconDots';
import IconKey from '@tabler/icons-react/icons/IconKey';
import IconPencil from '@tabler/icons-react/icons/IconPencil';
import IconPlus from '@tabler/icons-react/icons/IconPlus';
import IconTrash from '@tabler/icons-react/icons/IconTrash';
import { useQueries } from '@tanstack/react-query';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useListCuentas } from '../../api/generated/endpoints/cuentas/cuentas';
import { getListUsuarioQueryOptions } from '../../api/generated/endpoints/usuarios/usuarios';
import type { Cuenta } from '../../api/generated/model/cuenta';
import { useAuth, usePermisos } from '../../auth/AuthContext';
import { PageHeader } from '../../components/PageHeader';
import { ApiErrorAlert, PageLoader } from '../../components/QueryState';
import { SinAcceso } from '../../components/SinAcceso';
import { displayEntity, displayFieldsOf, entityPath } from '../../entities/registry';
import type { EntityRecord } from '../../entities/types';
import { BorrarCuentaModal, CuentaFormModal, RestablecerPasswordModal } from './CuentaModals';

type Accion = { tipo: 'alta' } | { tipo: 'editar' | 'password' | 'borrar'; cuenta: Cuenta } | null;

/** Administración de cuentas de acceso (solo administradores; la API lo exige igual). */
export function CuentasPage() {
  const { esAdmin } = usePermisos();
  if (!esAdmin) return <SinAcceso />;
  return <Cuentas />;
}

function Cuentas() {
  const { cuenta: actual } = useAuth();
  const { data, error, isPending } = useListCuentas();
  const [accion, setAccion] = useState<Accion>(null);
  const cerrar = () => setAccion(null);
  const nombres = useNombresDeUsuarios((data ?? []).flatMap((c) => (c.usuarioId != null ? [c.usuarioId] : [])));

  return (
    <Stack>
      <PageHeader
        title="Cuentas"
        actions={
          <Button onClick={() => setAccion({ tipo: 'alta' })} leftSection={<IconPlus size={18} aria-hidden="true" />}>
            Nueva cuenta
          </Button>
        }
      />

      {error && <ApiErrorAlert error={error} title="No se pudieron cargar las cuentas" />}
      {isPending ? (
        <PageLoader />
      ) : (
        <Table.ScrollContainer minWidth={700}>
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Usuario</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Rol</Table.Th>
                <Table.Th>Persona vinculada</Table.Th>
                <Table.Th>Estado</Table.Th>
                <Table.Th w={48} />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data?.map((c) => (
                <Table.Tr key={c.id}>
                  <Table.Td>
                    {c.usuario}
                    {c.id === actual?.id && (
                      <Text span size="xs" c="dimmed">
                        {' '}
                        (vos)
                      </Text>
                    )}
                  </Table.Td>
                  <Table.Td>{c.email || '—'}</Table.Td>
                  <Table.Td>{c.roles.join(', ') || '—'}</Table.Td>
                  <Table.Td>
                    {c.usuarioId != null ? (
                      <Anchor component={Link} to={entityPath('Usuarios', c.usuarioId)}>
                        {nombres.get(c.usuarioId) ?? `Usuario #${c.usuarioId}`}
                      </Anchor>
                    ) : (
                      '—'
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Group gap={4}>
                      <Badge color={c.bloqueada ? 'red' : 'green'} variant="light">
                        {c.bloqueada ? 'Bloqueada' : 'Activa'}
                      </Badge>
                      {c.debeCambiarPassword && (
                        <Badge color="yellow" variant="light">
                          Debe cambiar contraseña
                        </Badge>
                      )}
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Menu position="bottom-end" withArrow>
                      <Menu.Target>
                        <ActionIcon variant="subtle" aria-label={`Acciones de ${c.usuario}`}>
                          <IconDots size={18} aria-hidden="true" />
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item
                          leftSection={<IconPencil size={16} aria-hidden="true" />}
                          onClick={() => setAccion({ tipo: 'editar', cuenta: c })}
                        >
                          Editar
                        </Menu.Item>
                        <Menu.Item
                          leftSection={<IconKey size={16} aria-hidden="true" />}
                          onClick={() => setAccion({ tipo: 'password', cuenta: c })}
                        >
                          Restablecer contraseña
                        </Menu.Item>
                        <Menu.Divider />
                        <Menu.Item
                          color="red"
                          leftSection={<IconTrash size={16} aria-hidden="true" />}
                          disabled={c.id === actual?.id}
                          onClick={() => setAccion({ tipo: 'borrar', cuenta: c })}
                        >
                          Eliminar
                        </Menu.Item>
                      </Menu.Dropdown>
                    </Menu>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}

      {/* Se montan al abrirse: cada apertura arranca con el formulario limpio. */}
      {(accion?.tipo === 'alta' || accion?.tipo === 'editar') && (
        <CuentaFormModal cuenta={accion.tipo === 'editar' ? accion.cuenta : undefined} onClose={cerrar} />
      )}
      {accion?.tipo === 'password' && <RestablecerPasswordModal cuenta={accion.cuenta} onClose={cerrar} />}
      {accion?.tipo === 'borrar' && <BorrarCuentaModal cuenta={accion.cuenta} onClose={cerrar} />}
    </Stack>
  );
}

/** La API devuelve a lo sumo 25 elementos por respuesta: los ids se piden en tandas de ese tamaño. */
const TANDA = 25;

/**
 * Texto de cada persona vinculada, con un pedido por tanda (`Id eq 1 or Id eq 2 ...`) en lugar de uno por cuenta.
 * Mientras carga, o si falla, cada fila muestra "Usuario #id".
 */
function useNombresDeUsuarios(ids: number[]): Map<number, string> {
  const unicos = [...new Set(ids)].sort((a, b) => a - b);
  const tandas: number[][] = [];
  for (let i = 0; i < unicos.length; i += TANDA) tandas.push(unicos.slice(i, i + TANDA));
  const resultados = useQueries({
    queries: tandas.map((tanda) =>
      getListUsuarioQueryOptions({
        $filter: tanda.map((id) => `Id eq ${id}`).join(' or '),
        $select: ['Id', ...displayFieldsOf('Usuario')],
      }),
    ),
  });
  const nombres = new Map<number, string>();
  for (const { data } of resultados) {
    for (const usuario of data?.value ?? []) {
      if (usuario.Id != null) nombres.set(usuario.Id, displayEntity(usuario as EntityRecord, 'Usuario'));
    }
  }
  return nombres;
}
