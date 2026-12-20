import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import BotonTexto from './BotonTexto.vue';
import EncabezadoPagina from './EncabezadoPagina.vue';

const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:resto(.*)*', component: {} }] });
const global = { plugins: [router] };

describe('BotonTexto', () => {
  it('es un boton comun por defecto', () => {
    const boton = mount(BotonTexto, { slots: { default: 'Guardar' } }).get('button');
    expect(boton.attributes('type')).toBe('button');
    expect(boton.text()).toBe('Guardar');
  });

  it('mientras carga queda deshabilitado y lo anuncia', () => {
    const boton = mount(BotonTexto, { props: { type: 'submit', cargando: true } }).get('button');
    expect(boton.attributes('type')).toBe('submit');
    expect(boton.attributes()).toHaveProperty('disabled');
    expect(boton.attributes('aria-busy')).toBe('true');
  });

  it('con `to` es un link y deja pasar el click', async () => {
    let clicks = 0;
    const wrapper = mount(BotonTexto, {
      props: { to: '/marcas', onClick: () => clicks++ },
      slots: { default: 'Marcas' },
      global,
    });
    const link = wrapper.get('a');
    expect(link.attributes('href')).toBe('/marcas');
    await link.trigger('click');
    expect(clicks).toBe(1);
  });
});

describe('EncabezadoPagina', () => {
  it('muestra el titulo, las migas con su destino y las acciones', () => {
    const wrapper = mount(EncabezadoPagina, {
      props: { titulo: 'Peugeot', migas: [{ label: 'Marcas', to: '/marcas' }, { label: 'Sin link' }] },
      slots: { acciones: '<button>Editar</button>' },
      global,
    });
    const migas = wrapper.get('nav[aria-label="Ubicación"]');
    expect(migas.get('a').attributes('href')).toBe('/marcas');
    expect(migas.text()).toContain('Sin link');
    expect(wrapper.text()).toContain('Peugeot');
    expect(wrapper.get('button').text()).toBe('Editar');
  });

  it('sin migas no dibuja la navegacion', () => {
    expect(
      mount(EncabezadoPagina, { props: { titulo: 'Inicio' }, global })
        .find('nav')
        .exists(),
    ).toBe(false);
  });
});
