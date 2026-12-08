import { ActionIcon, Tooltip, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import IconMoon from '@tabler/icons-react/icons/IconMoon';
import IconSun from '@tabler/icons-react/icons/IconSun';

/**
 * Alterna entre modo claro y oscuro. Mientras el usuario no elige, se sigue la preferencia del sistema
 * (`defaultColorScheme="auto"`); la eleccion queda guardada en localStorage por Mantine.
 */
export function ColorSchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  // SPA sin SSR: se puede leer el valor real en el primer render (evita que el icono parpadee).
  const computed = useComputedColorScheme('light', { getInitialValueInEffect: false });
  const isDark = computed === 'dark';
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
  const Icono = isDark ? IconSun : IconMoon;

  return (
    <Tooltip label={label}>
      <ActionIcon
        variant="default"
        size="lg"
        aria-label={label}
        onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
      >
        <Icono size={18} stroke={1.8} aria-hidden="true" />
      </ActionIcon>
    </Tooltip>
  );
}
