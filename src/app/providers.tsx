import { Card, MantineProvider, Modal, Table, Title, createTheme, type MantineColorsTuple } from '@mantine/core';
import { DatesProvider } from '@mantine/dates';
import { Notifications } from '@mantine/notifications';
import 'dayjs/locale/es';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import axios from 'axios';
import type { ReactNode } from 'react';
import { AuthProvider } from '../auth/AuthProvider';

/** Azul petroleo, el primario de la interfaz (tono 7 = #1c5d78, el del logo). */
const petroleo: MantineColorsTuple = [
  '#eaf4f8',
  '#d3e6ee',
  '#a6cddc',
  '#76b2c8',
  '#4f9bb7',
  '#368cad',
  '#2a7697',
  '#1c5d78',
  '#154d65',
  '#0c3a4e',
];

const FUENTE = 'Barlow, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/**
 * Estetica "senaletica vial": Barlow (inspirada en los carteles de ruta) y azul petroleo. Los estados usan los
 * colores de Mantine (rojo, amarillo, verde). Los defaults de componentes evitan repetir props en cada pantalla.
 */
const theme = createTheme({
  primaryColor: 'petroleo',
  primaryShade: { light: 7, dark: 6 },
  colors: { petroleo },
  fontFamily: FUENTE,
  headings: { fontFamily: FUENTE, fontWeight: '600' },
  defaultRadius: 'sm',
  components: {
    Card: Card.extend({ defaultProps: { withBorder: true, radius: 'md' } }),
    Modal: Modal.extend({ defaultProps: { centered: true } }),
    Title: Title.extend({ styles: { root: { letterSpacing: '-0.01em' } } }),
    // Numeros tabulares: las cifras quedan alineadas en columna.
    Table: Table.extend({ styles: { table: { fontVariantNumeric: 'tabular-nums' } } }),
  },
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Un reintento, salvo ante errores del cliente (400, 401, 403, 404): no se resuelven solos.
      retry: (intentos, error) => {
        const status = axios.isAxiosError(error) ? (error.response?.status ?? 0) : 0;
        return intentos < 1 && !(status >= 400 && status < 500);
      },
      refetchOnWindowFocus: false,
    },
  },
});

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <DatesProvider settings={{ locale: 'es' }}>
        <Notifications position="top-right" />
        <QueryClientProvider client={queryClient}>
          <AuthProvider>{children}</AuthProvider>
          <ReactQueryDevtools buttonPosition="bottom-left" />
        </QueryClientProvider>
      </DatesProvider>
    </MantineProvider>
  );
}
