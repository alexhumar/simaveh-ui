import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Group, Modal, PasswordInput, Select, Stack, Switch, Text, TextInput } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  getListCuentasQueryKey,
  useCreateCuenta,
  useDeleteCuenta,
  useRestablecerPassword,
  useUpdateCuenta,
} from '../../api/generated/endpoints/cuentas/cuentas';
import { CuentaRolesItem, type Cuenta } from '../../api/generated/model';
import { ApiErrorAlert } from '../../components/QueryState';
import { displayEntity } from '../../entities/registry';
import { EntitySelect, type EntityRef } from '../entities/EntitySelect';
import { useEntity } from '../entities/hooks';

const ROLES = Object.values(CuentaRolesItem);
const POLITICA = 'Al menos 8 caracteres, con un número y una minúscula.';

function useRefrescarCuentas() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: getListCuentasQueryKey() });
}

const passwordConConfirmacion = z
  .object({ password: z.string().min(1, 'Ingresá la contraseña.'), confirmacion: z.string() })
  .refine((v) => v.password === v.confirmacion, { path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });

// ---- Alta y edicion ----

const cuentaSchema = z.object({
  usuario: z.string().trim(),
  email: z.string().trim(),
  password: z.string(),
  confirmacion: z.string(),
  rol: z.enum(ROLES as [CuentaRolesItem, ...CuentaRolesItem[]]),
  bloqueada: z.boolean(),
});
type CuentaForm = z.infer<typeof cuentaSchema>;

/** Alta (sin `cuenta`) o edición de una cuenta. La persona vinculada es un Usuario del dominio. */
export function CuentaFormModal({
  opened,
  cuenta,
  onClose,
}: {
  opened: boolean;
  cuenta?: Cuenta;
  onClose: () => void;
}) {
  const esAlta = !cuenta;
  const refrescar = useRefrescarCuentas();
  const form = useForm<CuentaForm>({
    resolver: zodResolver(
      cuentaSchema.superRefine((v, ctx) => {
        if (!esAlta) return;
        if (!v.usuario) ctx.addIssue({ code: 'custom', path: ['usuario'], message: 'Ingresá el usuario.' });
        if (!v.password) ctx.addIssue({ code: 'custom', path: ['password'], message: 'Ingresá la contraseña.' });
        if (v.password !== v.confirmacion)
          ctx.addIssue({ code: 'custom', path: ['confirmacion'], message: 'Las contraseñas no coinciden.' });
      }),
    ),
    defaultValues: {
      usuario: cuenta?.usuario ?? '',
      email: cuenta?.email ?? '',
      password: '',
      confirmacion: '',
      rol: (cuenta?.roles[0] as CuentaRolesItem | undefined) ?? CuentaRolesItem.Usuario,
      bloqueada: cuenta?.bloqueada ?? false,
    },
  });

  // Persona vinculada: se muestra con su nombre en cuanto se carga.
  const vinculado = useEntity('Usuarios', cuenta?.usuarioId ?? undefined);
  const [persona, setPersona] = useState<EntityRef | null | undefined>(undefined);
  const personaActual: EntityRef | null =
    persona !== undefined
      ? persona
      : cuenta?.usuarioId != null
        ? {
            set: 'Usuarios',
            key: cuenta.usuarioId,
            label: vinculado.data ? displayEntity(vinculado.data, 'Usuario') : `Usuario #${cuenta.usuarioId}`,
          }
        : null;

  const crear = useCreateCuenta();
  const modificar = useUpdateCuenta();
  const mutacion = esAlta ? crear : modificar;

  const onSubmit = form.handleSubmit((v) => {
    const usuarioId = personaActual ? Number(personaActual.key) : null;
    const email = v.email || null;
    const alTerminar = {
      onSuccess: async () => {
        await refrescar();
        notifications.show({ color: 'green', message: esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.' });
        onClose();
      },
    };
    if (esAlta)
      crear.mutate({ data: { usuario: v.usuario, email, password: v.password, rol: v.rol, usuarioId } }, alTerminar);
    else
      modificar.mutate({ id: cuenta.id, data: { email, rol: v.rol, bloqueada: v.bloqueada, usuarioId } }, alTerminar);
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={esAlta ? 'Nueva cuenta' : `Editar cuenta ${cuenta.usuario}`}
      centered
    >
      <Stack component="form" onSubmit={onSubmit}>
        {esAlta && (
          <TextInput
            label="Usuario"
            withAsterisk
            autoComplete="off"
            {...form.register('usuario')}
            error={form.formState.errors.usuario?.message}
          />
        )}
        <TextInput label="Email" type="email" {...form.register('email')} />
        {esAlta && (
          <>
            <PasswordInput
              label="Contraseña inicial"
              description={`${POLITICA} El titular deberá cambiarla.`}
              withAsterisk
              autoComplete="new-password"
              {...form.register('password')}
              error={form.formState.errors.password?.message}
            />
            <PasswordInput
              label="Repetir contraseña"
              withAsterisk
              autoComplete="new-password"
              {...form.register('confirmacion')}
              error={form.formState.errors.confirmacion?.message}
            />
          </>
        )}
        <Controller
          name="rol"
          control={form.control}
          render={({ field }) => (
            <Select
              label="Rol"
              withAsterisk
              data={ROLES}
              value={field.value}
              onChange={field.onChange}
              allowDeselect={false}
            />
          )}
        />
        <EntitySelect
          label="Persona vinculada (Usuario)"
          sets={['Usuarios']}
          value={personaActual}
          onChange={setPersona}
          placeholder="Sin vincular"
          clearable
        />
        <Text size="xs" c="dimmed" mt={-8}>
          Vincula la cuenta con un Usuario del sistema (sus vehículos y mantenimientos).
        </Text>
        {!esAlta && (
          <Controller
            name="bloqueada"
            control={form.control}
            render={({ field }) => (
              <Switch
                label="Bloqueada (no puede iniciar sesión)"
                checked={field.value}
                onChange={(e) => field.onChange(e.currentTarget.checked)}
              />
            )}
          />
        )}
        {mutacion.error && <ApiErrorAlert error={mutacion.error} title="No se pudo guardar" />}
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={mutacion.isPending}>
            Guardar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}

// ---- Restablecer contraseña ----

export function RestablecerPasswordModal({ cuenta, onClose }: { cuenta: Cuenta; onClose: () => void }) {
  const refrescar = useRefrescarCuentas();
  const form = useForm<z.infer<typeof passwordConConfirmacion>>({
    resolver: zodResolver(passwordConConfirmacion),
    defaultValues: { password: '', confirmacion: '' },
  });
  const restablecer = useRestablecerPassword();

  const onSubmit = form.handleSubmit(({ password }) =>
    restablecer.mutate(
      { id: cuenta.id, data: { password } },
      {
        onSuccess: async () => {
          await refrescar();
          notifications.show({ color: 'green', message: `Contraseña de ${cuenta.usuario} restablecida.` });
          onClose();
        },
      },
    ),
  );

  return (
    <Modal opened onClose={onClose} title={`Restablecer contraseña de ${cuenta.usuario}`} centered>
      <Stack component="form" onSubmit={onSubmit}>
        <Text size="sm" c="dimmed">
          La cuenta queda marcada para que el titular cambie la contraseña al ingresar.
        </Text>
        <PasswordInput
          label="Contraseña nueva"
          description={POLITICA}
          autoComplete="new-password"
          {...form.register('password')}
          error={form.formState.errors.password?.message}
        />
        <PasswordInput
          label="Repetir contraseña"
          autoComplete="new-password"
          {...form.register('confirmacion')}
          error={form.formState.errors.confirmacion?.message}
        />
        {restablecer.error && <ApiErrorAlert error={restablecer.error} title="No se pudo restablecer" />}
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={restablecer.isPending}>
            Restablecer
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}

// ---- Borrar ----

export function BorrarCuentaModal({ cuenta, onClose }: { cuenta: Cuenta; onClose: () => void }) {
  const refrescar = useRefrescarCuentas();
  const borrar = useDeleteCuenta();

  return (
    <Modal opened onClose={onClose} title="Eliminar cuenta" centered>
      <Stack>
        <Text>
          ¿Eliminar la cuenta <b>{cuenta.usuario}</b>? No podrá volver a iniciar sesión. Los datos del sistema
          (vehículos, mantenimientos) no se borran.
        </Text>
        {borrar.error && <ApiErrorAlert error={borrar.error} title="No se pudo eliminar" />}
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            color="red"
            loading={borrar.isPending}
            onClick={() =>
              borrar.mutate(
                { id: cuenta.id },
                {
                  onSuccess: async () => {
                    await refrescar();
                    notifications.show({ color: 'green', message: 'Cuenta eliminada.' });
                    onClose();
                  },
                },
              )
            }
          >
            Eliminar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
