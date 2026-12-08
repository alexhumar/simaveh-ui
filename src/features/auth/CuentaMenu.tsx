import { Avatar, Menu, UnstyledButton } from '@mantine/core';
import IconKey from '@tabler/icons-react/icons/IconKey';
import IconLogout from '@tabler/icons-react/icons/IconLogout';
import { useAuth } from '../../auth/AuthContext';

/** Menú de la cuenta en el header: usuario y rol, cambiar contraseña, cerrar sesión. */
export function CuentaMenu({ onCambiarPassword }: { onCambiarPassword: () => void }) {
  const { cuenta, logout } = useAuth();
  if (!cuenta) return null;

  return (
    <Menu position="bottom-end" withArrow shadow="md">
      <Menu.Target>
        <UnstyledButton aria-label="Cuenta">
          <Avatar radius="xl" size="md" color="petroleo" name={cuenta.usuario} />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>
          {cuenta.usuario} · {cuenta.roles.join(', ') || 'sin rol'}
        </Menu.Label>
        <Menu.Item leftSection={<IconKey size={16} aria-hidden="true" />} onClick={onCambiarPassword}>
          Cambiar contraseña
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item color="red" leftSection={<IconLogout size={16} aria-hidden="true" />} onClick={logout}>
          Cerrar sesión
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
