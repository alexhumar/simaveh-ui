import { Alert, AppShell, Burger, Button, Group, NavLink, ScrollArea, Text, Title } from '@mantine/core';
import IconHome from '@tabler/icons-react/icons/IconHome';
import IconShieldLock from '@tabler/icons-react/icons/IconShieldLock';
import IconUserCircle from '@tabler/icons-react/icons/IconUserCircle';
import type { TablerIcon } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { lazy, Suspense } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useGetVersion } from '../api/generated/endpoints/version/version';
import { useAuth, usePermisos } from '../auth/AuthContext';
import { ENTITIES, MENU, entityPath } from '../entities/registry';
import { CuentaMenu } from '../features/auth/CuentaMenu';
import { ColorSchemeToggle } from './ColorSchemeToggle';
import { Logo } from './Logo';
import { ICONO_GRUPO } from './menuIcons';

// Se carga al abrirse (arrastra zod y react-hook-form, que no hacen falta en el bundle inicial).
const CambiarPasswordModal = lazy(async () => ({
  default: (await import('../features/auth/CambiarPasswordModal')).CambiarPasswordModal,
}));

export function AppLayout() {
  const [opened, { toggle, close }] = useDisclosure();
  const [cambioPassword, cambioPasswordModal] = useDisclosure(false);
  const { data: version } = useGetVersion();
  const { cuenta } = useAuth();
  const { esAdmin } = usePermisos();
  // Rol Usuario sin persona vinculada: la API no le muestra datos propios ni le deja crear.
  const sinVinculo = cuenta != null && !esAdmin && cuenta.usuarioId == null;
  const { pathname } = useLocation();

  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{ width: 270, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Abrir menú" />
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Group gap={8} wrap="nowrap">
                <Logo size={28} />
                <Title order={3} fw={700}>
                  SiMaVeh
                </Title>
              </Group>
            </Link>
          </Group>
          <Group gap="sm">
            <Text size="xs" c="dimmed" visibleFrom="xs">
              UI v{__APP_VERSION__}
              {version && ` · API v${version.version}`}
            </Text>
            <ColorSchemeToggle />
            <CuentaMenu onCambiarPassword={cambioPasswordModal.open} />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar>
        <AppShell.Section grow component={ScrollArea} p="xs">
          <MenuNavegacion pathname={pathname} onNavigate={close} />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        {sinVinculo && (
          <Alert color="orange" mb="md" title="Cuenta sin persona vinculada">
            Tu cuenta no está vinculada a un Usuario del sistema, así que no vas a ver ni poder cargar vehículos,
            services ni mantenimientos. Pedile a un administrador que la vincule.
          </Alert>
        )}
        {cuenta?.debeCambiarPassword && (
          <Alert color="yellow" mb="md" title="Cambiá tu contraseña">
            <Group justify="space-between" align="center">
              <Text size="sm">
                La contraseña de esta cuenta fue asignada por un administrador (o es la inicial). Te recomendamos
                cambiarla.
              </Text>
              <Button size="xs" variant="light" color="yellow" onClick={cambioPasswordModal.open}>
                Cambiar contraseña
              </Button>
            </Group>
          </Alert>
        )}
        <Outlet />
      </AppShell.Main>

      {cambioPassword && (
        <Suspense>
          <CambiarPasswordModal onClose={cambioPasswordModal.close} />
        </Suspense>
      )}
    </AppShell>
  );
}

/**
 * Administrador: todas las entidades agrupadas + Administración.
 * Usuario: solo lo que puede gestionar ("Mis datos") y su perfil; el resto (catálogos) se consulta desde las
 * relaciones y los selectores, en modo lectura.
 */
function MenuNavegacion({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  const { cuenta } = useAuth();
  const { esAdmin, puedeGestionar } = usePermisos();
  const section = pathname.split('/')[1] ?? '';
  const link = (to: string, label: string, active: boolean, Icono?: TablerIcon) => (
    <NavLink
      key={to}
      component={Link}
      to={to}
      label={label}
      active={active}
      onClick={onNavigate}
      leftSection={Icono && <Icono size={18} stroke={1.6} aria-hidden="true" />}
    />
  );
  const inicio = link('/', 'Inicio', section === '', IconHome);

  if (!esAdmin) {
    const propias = Object.values(ENTITIES)
      .filter((e) => e.set !== 'Usuarios' && puedeGestionar(e.set))
      .sort((a, b) => a.plural.localeCompare(b.plural, 'es'));
    const perfil = cuenta?.usuarioId != null ? entityPath('Usuarios', cuenta.usuarioId) : undefined;
    return (
      <>
        {inicio}
        <Text size="sm" fw={600} c="dimmed" px="sm" mt="md" mb={4}>
          Mis datos
        </Text>
        {propias.map((e) => link(`/${e.slug}`, e.plural, e.slug === section, ICONO_GRUPO[e.group]))}
        {perfil && link(perfil, 'Mi perfil', pathname === perfil, IconUserCircle)}
      </>
    );
  }

  return (
    <>
      {inicio}
      {MENU.map(({ group, entities }) => {
        const Icono = ICONO_GRUPO[group];
        return (
          <NavLink
            key={group}
            label={group}
            fw={600}
            leftSection={<Icono size={18} stroke={1.6} aria-hidden="true" />}
            defaultOpened={entities.some((e) => e.slug === section)}
            childrenOffset={28}
          >
            {entities.map((e) => link(`/${e.slug}`, e.plural, e.slug === section))}
          </NavLink>
        );
      })}
      <NavLink
        label="Administración"
        fw={600}
        leftSection={<IconShieldLock size={18} stroke={1.6} aria-hidden="true" />}
        defaultOpened={section === 'administracion'}
        childrenOffset={28}
      >
        {link('/administracion/cuentas', 'Cuentas', pathname.startsWith('/administracion/cuentas'))}
      </NavLink>
    </>
  );
}
