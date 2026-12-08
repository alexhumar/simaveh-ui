import { Anchor, Breadcrumbs, Group, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';

export interface Miga {
  label: string;
  /** Sin destino, la miga es solo texto. */
  to?: To;
}

interface PageHeaderProps {
  /** Texto o contenido del titulo (h2). */
  title: ReactNode;
  /** Migas de pan hasta la pantalla actual, sin incluirla (la pantalla actual es el titulo). */
  migas?: Miga[];
  /** Texto secundario debajo del titulo. */
  description?: ReactNode;
  /** Botones de la pantalla, a la derecha. */
  actions?: ReactNode;
}

/** Encabezado comun de las pantallas: migas, titulo y acciones. */
export function PageHeader({ title, migas, description, actions }: PageHeaderProps) {
  return (
    <Group justify="space-between" align="flex-end" gap="sm">
      <Stack gap={4}>
        {migas && migas.length > 0 && (
          <nav aria-label="Ubicación">
            <Breadcrumbs separator="›" separatorMargin={6}>
              {migas.map((m, i) =>
                m.to ? (
                  <Anchor key={i} component={Link} to={m.to} size="sm">
                    {m.label}
                  </Anchor>
                ) : (
                  <Text key={i} size="sm" c="dimmed">
                    {m.label}
                  </Text>
                ),
              )}
            </Breadcrumbs>
          </nav>
        )}
        <Title order={2}>{title}</Title>
        {description}
      </Stack>
      {actions && <Group gap="sm">{actions}</Group>}
    </Group>
  );
}
