import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Group,
  Modal,
  PasswordInput,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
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
  // Persona vinculada: un Usuario existente (selector) o uno nuevo que la API crea en el mismo paso.
  modoPersona: z.enum(['existente', 'nueva']),
  nombre: z.string().trim(),
  apellido: z.string().trim(),
  numeroDocumento: z.string().trim(),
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
        if (v.rol === CuentaRolesItem.Usuario && v.modoPersona === 'nueva') {
          if (!v.nombre) ctx.addIssue({ code: 'custom', path: ['nombre'], message: 'Ingresá el nombre.' });
          if (!v.apellido) ctx.addIssue({ code: 'custom', path: ['apellido'], message: 'Ingresá el apellido.' });
          if (!v.numeroDocumento)
            ctx.addIssue({ code: 'custom', path: ['numeroDocumento'], message: 'Ingresá el documento.' });
        }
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
      modoPersona: 'existente',
      nombre: '',
      apellido: '',
      numeroDocumento: '',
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

  const rol = useWatch({ control: form.control, name: 'rol' });
  const modoPersona = useWatch({ control: form.control, name: 'modoPersona' });
  const requierePersona = rol === CuentaRolesItem.Usuario;
  const [faltaPersona, setFaltaPersona] = useState(false);

  const onSubmit = form.handleSubmit((v) => {
    // Una cuenta de rol Usuario tiene que quedar vinculada a una persona (la API tambien lo exige).
    const nueva = requierePersona && v.modoPersona === 'nueva';
    if (requierePersona && !nueva && !personaActual) {
      setFaltaPersona(true);
      return;
    }
    const usuarioId = !nueva && personaActual ? Number(personaActual.key) : null;
    const nuevoUsuario = nueva
      ? { nombre: v.nombre, apellido: v.apellido, numeroDocumento: v.numeroDocumento }
      : undefined;
    const email = v.email || null;
    const alTerminar = {
      onSuccess: async () => {
        await refrescar();
        notifications.show({ color: 'green', message: esAlta ? 'Cuenta creada.' : 'Cuenta actualizada.' });
        onClose();
      },
    };
    if (esAlta)
      crear.mutate(
        { data: { usuario: v.usuario, email, password: v.password, rol: v.rol, usuarioId, nuevoUsuario } },
        alTerminar,
      );
    else
      modificar.mutate(
        { id: cuenta.id, data: { email, rol: v.rol, bloqueada: v.bloqueada, usuarioId, nuevoUsuario } },
        alTerminar,
      );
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
        {requierePersona && (
          <Controller
            name="modoPersona"
            control={form.control}
            render={({ field }) => (
              <SegmentedControl
                data={[
                  { value: 'existente', label: 'Persona existente' },
                  { value: 'nueva', label: 'Crear persona nueva' },
                ]}
                value={field.value}
                onChange={(valor) => {
                  field.onChange(valor);
                  setFaltaPersona(false);
                }}
              />
            )}
          />
        )}
        {requierePersona && modoPersona === 'nueva' ? (
          <Group grow align="flex-start">
            <TextInput
              label="Nombre"
              withAsterisk
              {...form.register('nombre')}
              error={form.formState.errors.nombre?.message}
            />
            <TextInput
              label="Apellido"
              withAsterisk
              {...form.register('apellido')}
              error={form.formState.errors.apellido?.message}
            />
            <TextInput
              label="Documento"
              withAsterisk
              {...form.register('numeroDocumento')}
              error={form.formState.errors.numeroDocumento?.message}
            />
          </Group>
        ) : (
          <EntitySelect
            label="Persona vinculada (Usuario)"
            sets={['Usuarios']}
            value={personaActual}
            onChange={(valor) => {
              setPersona(valor);
              setFaltaPersona(false);
            }}
            placeholder={requierePersona ? 'Elegí una persona' : 'Sin vincular'}
            clearable={!requierePersona}
            withAsterisk={requierePersona}
            error={faltaPersona ? 'Una cuenta con rol Usuario tiene que estar vinculada a una persona.' : undefined}
          />
        )}
        <Text size="xs" c="dimmed" mt={-8}>
          {requierePersona
            ? 'La cuenta ve y gestiona solo los datos de esta persona (sus vehículos, services y mantenimientos).'
            : 'Opcional para administradores.'}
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
