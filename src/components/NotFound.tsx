import { Button, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <Stack align="center" py="xl">
      <Title order={2}>Página no encontrada</Title>
      <Text c="dimmed">La dirección no corresponde a ninguna sección.</Text>
      <Button component={Link} to="/">
        Volver al inicio
      </Button>
    </Stack>
  );
}
