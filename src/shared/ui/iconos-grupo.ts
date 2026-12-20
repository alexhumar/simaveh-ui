import IconBuildingWarehouse from '@tabler/icons-vue/icons/IconBuildingWarehouse';
import IconCar from '@tabler/icons-vue/icons/IconCar';
import IconCategory from '@tabler/icons-vue/icons/IconCategory';
import IconCoin from '@tabler/icons-vue/icons/IconCoin';
import IconEngine from '@tabler/icons-vue/icons/IconEngine';
import IconMap from '@tabler/icons-vue/icons/IconMap';
import IconTool from '@tabler/icons-vue/icons/IconTool';
import IconUsers from '@tabler/icons-vue/icons/IconUsers';
import type { Component } from 'vue';
import type { MenuGroup } from '../../entities/config';

/**
 * Icono de cada grupo del menu (tambien en los items de "Mis datos").
 * Vive aca y no en `config.ts` para que la configuracion de entidades no dependa de Vue.
 */
export const ICONO_GRUPO: Record<MenuGroup, Component> = {
  Vehículos: IconCar,
  Mantenimiento: IconTool,
  'Repuestos e insumos': IconEngine,
  Reparadores: IconBuildingWarehouse,
  Personas: IconUsers,
  Geografía: IconMap,
  Monedas: IconCoin,
  Catálogos: IconCategory,
};
