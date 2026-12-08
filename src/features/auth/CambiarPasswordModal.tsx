import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Group, Modal, PasswordInput, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useCambiarPassword } from '../../api/generated/endpoints/auth/auth';
import { useAuth } from '../../auth/AuthContext';
import { ApiErrorAlert } from '../../components/QueryState';
import { POLITICA_PASSWORD } from './politicaPassword';

const schema = z
  .object({
    passwordActual: z.string().min(1, 'Ingresá la contraseña actual.'),
    passwordNueva: z.string().min(1, 'Ingresá la contraseña nueva.'),
    confirmacion: z.string(),
  })
  .refine((v) => v.passwordNueva === v.confirmacion, {
    path: ['confirmacion'],
    message: 'Las contraseñas no coinciden.',
  });
type Form = z.infer<typeof schema>;

/** Cambio de la contraseña propia. La política la valida la API. Se monta al abrirse y se desmonta al cerrarse. */
export function CambiarPasswordModal({ onClose }: { onClose: () => void }) {
  const { actualizarSesion } = useAuth();
  const form = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { passwordActual: '', passwordNueva: '', confirmacion: '' },
  });
  const cambiar = useCambiarPassword();

  const onSubmit = form.handleSubmit(({ passwordActual, passwordNueva }) =>
    cambiar.mutate(
      { data: { passwordActual, passwordNueva } },
      {
        // El cambio invalida el token anterior: la API devuelve una sesion nueva y se guarda.
        onSuccess: (respuesta) => {
          actualizarSesion(respuesta);
          notifications.show({ color: 'green', message: 'Contraseña actualizada.' });
          onClose();
        },
      },
    ),
  );

  return (
    <Modal opened onClose={onClose} title="Cambiar contraseña">
      <form onSubmit={onSubmit} noValidate>
        <Stack>
          <PasswordInput
            label="Contraseña actual"
            autoComplete="current-password"
            {...form.register('passwordActual')}
            error={form.formState.errors.passwordActual?.message}
          />
          <PasswordInput
            label="Contraseña nueva"
            description={POLITICA_PASSWORD}
            autoComplete="new-password"
            {...form.register('passwordNueva')}
            error={form.formState.errors.passwordNueva?.message}
          />
          <PasswordInput
            label="Repetir contraseña nueva"
            autoComplete="new-password"
            {...form.register('confirmacion')}
            error={form.formState.errors.confirmacion?.message}
          />
          {cambiar.error && <ApiErrorAlert error={cambiar.error} title="No se pudo cambiar la contraseña" />}
          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" loading={cambiar.isPending}>
              Guardar
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
