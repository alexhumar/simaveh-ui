import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import CampoInterruptor from './CampoInterruptor.vue';
import CampoNumero from './CampoNumero.vue';
import CampoTexto from './CampoTexto.vue';
import ControlSegmentado from './ControlSegmentado.vue';

describe('CampoTexto', () => {
  it('enlaza el valor, la etiqueta y el error con los atributos ARIA', async () => {
    const wrapper = mount(CampoTexto, {
      props: {
        etiqueta: 'Nombre',
        requerido: true,
        autocomplete: 'off',
        modelValue: 'Ana',
        'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }),
      },
    });
    const input = wrapper.get('input');
    expect(input.element.value).toBe('Ana');
    expect(input.attributes('autocomplete')).toBe('off');
    expect(input.attributes('aria-required')).toBe('true');
    expect(wrapper.get(`#${input.attributes('aria-labelledby')}`).text()).toContain('Nombre');

    await input.setValue('Ana María');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['Ana María']);

    await wrapper.setProps({ error: 'Falta el nombre.' });
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(wrapper.get(`#${input.attributes('aria-describedby')}`).text()).toBe('Falta el nombre.');
  });

  it('avisa al salir del campo', async () => {
    const wrapper = mount(CampoTexto, {
      props: { etiqueta: 'Nombre', modelValue: '', 'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }) },
    });
    await wrapper.get('input').trigger('blur');
    expect(wrapper.emitted('salir')).toHaveLength(1);
  });
});

describe('CampoNumero', () => {
  it('muestra el numero con formato argentino y entrega el valor numerico', async () => {
    const wrapper = mount(CampoNumero, {
      props: {
        etiqueta: 'Precio',
        modelValue: 1234.5,
        'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }),
      },
    });
    const input = wrapper.get('input');
    expect(input.element.value).toBe('1.234,5');

    await input.setValue('2500,75');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2500.75]);
    // Mientras se escribe no se reformatea; al salir, si.
    expect(input.element.value).toBe('2500,75');
    await input.trigger('blur');
    expect(input.element.value).toBe('2.500,75');
  });

  it('descarta lo que no es un numero y respeta `entero`', async () => {
    const wrapper = mount(CampoNumero, {
      props: {
        etiqueta: 'Cantidad',
        entero: true,
        modelValue: null,
        'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }),
      },
    });
    const input = wrapper.get('input');
    await input.setValue('12a,5');
    expect(input.element.value).toBe('125');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([125]);
  });

  it('un cambio desde afuera actualiza el texto', async () => {
    const wrapper = mount(CampoNumero, {
      props: { etiqueta: 'Precio', modelValue: 10, 'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }) },
    });
    await wrapper.setProps({ modelValue: 3000 });
    expect(wrapper.get('input').element.value).toBe('3.000');
  });
});

describe('CampoInterruptor', () => {
  it('es un switch que entrega si o no', async () => {
    const wrapper = mount(CampoInterruptor, {
      props: {
        etiqueta: 'Bloqueada',
        modelValue: false,
        'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }),
      },
    });
    const input = wrapper.get('input');
    expect(input.attributes('role')).toBe('switch');
    await input.setValue(true);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([true]);
    expect(input.element.checked).toBe(true);
  });
});

describe('ControlSegmentado', () => {
  it('marca la opcion del valor y entrega la elegida', async () => {
    const opciones = [
      { value: 'existente', label: 'Persona existente' },
      { value: 'nueva', label: 'Crear persona nueva' },
    ];
    const wrapper = mount(ControlSegmentado, {
      props: {
        opciones,
        etiqueta: 'Persona vinculada',
        modelValue: 'existente',
        'onUpdate:modelValue': (v) => wrapper.setProps({ modelValue: v }),
      },
    });
    expect(wrapper.get('[role="radiogroup"]').attributes('aria-label')).toBe('Persona vinculada');
    const [existente, nueva] = wrapper.findAll<HTMLInputElement>('input[type="radio"]');
    expect(existente!.element.checked).toBe(true);
    await nueva!.setValue(true);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['nueva']);
    expect(nueva!.element.checked).toBe(true);
  });
});
