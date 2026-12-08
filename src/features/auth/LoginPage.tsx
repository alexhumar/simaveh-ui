import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Card, Center, Group, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import { useAuth } from '../../auth/AuthContext';
import { ColorSchemeToggle } from '../../components/ColorSchemeToggle';
import { Logo } from '../../components/Logo';
import { ApiErrorAlert } from '../../components/QueryState';

const loginSchema = z.object({
  usuario: z.string().trim().min(1, 'Ingresá el usuario.'),
  password: z.string().min(1, 'Ingresá la contraseña.'),
});
type LoginForm = z.infer<typeof loginSchema>;

/** Solo se aceptan destinos internos (evita redirecciones a otros sitios). */
const destinoSeguro = (volver: string | null) => (volver?.startsWith('/') && !volver.startsWith('//') ? volver : '/');

export function LoginPage() {
  const { cuenta, login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const volver = destinoSeguro(searchParams.get('volver'));
  const [error, setError] = useState<unknown>(null);
  const form = useForm<LoginForm>({ resolver: zodResolver(loginSchema), defaultValues: { usuario: '', password: '' } });

  if (cuenta) return <Navigate to={volver} replace />;

  const onSubmit = form.handleSubmit(async ({ usuario, password }) => {
    setError(null);
    try {
      await login(usuario, password);
      navigate(volver, { replace: true });
    } catch (e) {
      setError(e);
    }
  });

  return (
    <Center mih="100vh" p="md" pos="relative">
      <div style={{ position: 'absolute', top: 16, right: 16 }}>
        <ColorSchemeToggle />
      </div>
      <Card shadow="sm" w={380} maw="100%" p="xl" component="form" onSubmit={onSubmit} noValidate>
        <Stack>
          <Group gap="sm" wrap="nowrap">
            <Logo size={44} />
            <div>
              <Title order={2} fw={700}>
                SiMaVeh
              </Title>
              <Text size="sm" c="dimmed">
                Registro de mantenimientos vehiculares
              </Text>
            </div>
          </Group>
          <TextInput
            label="Usuario"
            autoComplete="username"
            autoFocus
            {...form.register('usuario')}
            error={form.formState.errors.usuario?.message}
          />
          <PasswordInput
            label="Contraseña"
            autoComplete="current-password"
            {...form.register('password')}
            error={form.formState.errors.password?.message}
          />
          {error != null && <ApiErrorAlert error={error} title="No se pudo iniciar sesión" />}
          <Button type="submit" loading={form.formState.isSubmitting} fullWidth>
            Ingresar
          </Button>
        </Stack>
      </Card>
    </Center>
  );
}
