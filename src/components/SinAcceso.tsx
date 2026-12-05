import { Button, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

/** La cuenta no tiene permiso para esta pantalla (la API igual lo rechazaria con 403). */
export function SinAcceso() {
  return (
    <Stack align="center" py="xl">
      <Title order={2}>Sin acceso</Title>
      <Text c="dimmed">Tu cuenta no tiene permiso para realizar esta acción.</Text>
      <Button component={Link} to="/">
        Volver al inicio
      </Button>
    </Stack>
  );
}
