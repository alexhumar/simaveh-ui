import { ActionIcon, Anchor, Badge, Button, Group, Menu, Stack, Table, Text, Title } from '@mantine/core';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useListCuentas } from '../../api/generated/endpoints/cuentas/cuentas';
import type { Cuenta } from '../../api/generated/model';
import { useAuth, usePermisos } from '../../auth/AuthContext';
import { ApiErrorAlert, PageLoader } from '../../components/QueryState';
import { SinAcceso } from '../../components/SinAcceso';
import { displayEntity, entityPath } from '../../entities/registry';
import { useEntity } from '../entities/hooks';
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

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={2}>Cuentas</Title>
        <Button onClick={() => setAccion({ tipo: 'alta' })}>Nueva cuenta</Button>
      </Group>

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
                  <Table.Td>{c.usuarioId != null ? <UsuarioVinculado id={c.usuarioId} /> : '—'}</Table.Td>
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
                          ⋯
                        </ActionIcon>
                      </Menu.Target>
                      <Menu.Dropdown>
                        <Menu.Item onClick={() => setAccion({ tipo: 'editar', cuenta: c })}>Editar</Menu.Item>
                        <Menu.Item onClick={() => setAccion({ tipo: 'password', cuenta: c })}>
                          Restablecer contraseña
                        </Menu.Item>
                        <Menu.Divider />
                        <Menu.Item
                          color="red"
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
        <CuentaFormModal opened cuenta={accion.tipo === 'editar' ? accion.cuenta : undefined} onClose={cerrar} />
      )}
      {accion?.tipo === 'password' && <RestablecerPasswordModal cuenta={accion.cuenta} onClose={cerrar} />}
      {accion?.tipo === 'borrar' && <BorrarCuentaModal cuenta={accion.cuenta} onClose={cerrar} />}
    </Stack>
  );
}

function UsuarioVinculado({ id }: { id: number }) {
  const { data } = useEntity('Usuarios', id);
  return (
    <Anchor component={Link} to={entityPath('Usuarios', id)}>
      {data ? displayEntity(data, 'Usuario') : `Usuario #${id}`}
    </Anchor>
  );
}
