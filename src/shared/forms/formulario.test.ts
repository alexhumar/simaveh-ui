import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { escucharPuntero, useFormulario } from './formulario';

const schema = z
  .object({
    nombre: z.string().trim().min(1, 'Falta el nombre.'),
    clave: z.string(),
    repetir: z.string(),
  })
  .refine((v) => v.clave === v.repetir, { path: ['repetir'], message: 'No coinciden.' });

const armar = () => {
  const alEnviar = vi.fn();
  return { alEnviar, ...useFormulario({ inicial: { nombre: '', clave: '', repetir: '' }, schema, alEnviar }) };
};
const evento = () => new Event('submit');

describe('useFormulario', () => {
  it('muestra el error de un campo recien al salir de el', () => {
    const { campo } = armar();
    expect(campo('nombre').error).toBeUndefined();
    campo('nombre').onSalir();
    expect(campo('nombre').error).toBe('Falta el nombre.');
    campo('nombre')['onUpdate:modelValue']('Ana');
    expect(campo('nombre').error).toBeUndefined();
  });

  it('si se sale del campo con el mouse, el error espera a que se suelte el boton', async () => {
    const dejar = escucharPuntero();
    const { campo } = armar();
    window.dispatchEvent(new Event('pointerdown'));
    campo('nombre').onSalir();
    expect(campo('nombre').error).toBeUndefined();
    window.dispatchEvent(new Event('pointerup'));
    await vi.waitFor(() => expect(campo('nombre').error).toBe('Falta el nombre.'));
    dejar();
  });

  it('sin escuchar el puntero, el error aparece al salir aunque el boton este apretado', () => {
    const { campo } = armar();
    window.dispatchEvent(new Event('pointerdown'));
    campo('nombre').onSalir();
    expect(campo('nombre').error).toBe('Falta el nombre.');
  });

  it('al enviar con errores los marca todos y no ejecuta la accion', async () => {
    const { campo, enviar, modelo, alEnviar } = armar();
    modelo.nombre = 'Ana';
    modelo.clave = 'a';
    await enviar(evento());
    expect(campo('nombre').error).toBeUndefined();
    expect(campo('repetir').error).toBe('No coinciden.');
    expect(alEnviar).not.toHaveBeenCalled();
  });

  it('entrega los valores transformados por el schema', async () => {
    const { enviar, modelo, alEnviar } = armar();
    modelo.nombre = '  Ana ';
    await enviar(evento());
    expect(alEnviar).toHaveBeenCalledWith({ nombre: 'Ana', clave: '', repetir: '' });
  });

  it('lleva el foco al primer campo con error', async () => {
    const { enviar } = armar();
    const form = document.createElement('form');
    form.innerHTML = '<input id="a"><input id="b" aria-invalid="true">';
    document.body.append(form);
    const enviado = new Promise<void>((listo) =>
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        void enviar(e).then(listo);
      }),
    );
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await enviado;
    expect(document.activeElement?.id).toBe('b');
  });
});
