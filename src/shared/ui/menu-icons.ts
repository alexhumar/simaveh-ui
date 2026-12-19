import type { TablerIcon } from '@tabler/icons-angular';
import IconBuildingWarehouse from '@tabler/icons-angular/icons/IconBuildingWarehouse';
import IconCar from '@tabler/icons-angular/icons/IconCar';
import IconCategory from '@tabler/icons-angular/icons/IconCategory';
import IconCoin from '@tabler/icons-angular/icons/IconCoin';
import IconEngine from '@tabler/icons-angular/icons/IconEngine';
import IconMap from '@tabler/icons-angular/icons/IconMap';
import IconTool from '@tabler/icons-angular/icons/IconTool';
import IconUsers from '@tabler/icons-angular/icons/IconUsers';
import type { MenuGroup } from '../../entities/config';

/**
 * Icono de cada grupo del menu (tambien en los items de "Mis datos" y en las tarjetas del inicio).
 * Vive aca y no en `config.ts` para que la configuracion de entidades no dependa de Angular.
 * Los iconos se importan de a uno (`@tabler/icons-angular/icons/...`), no desde el barrel del paquete.
 */
export const ICONO_GRUPO: Record<MenuGroup, TablerIcon> = {
  Vehículos: IconCar,
  Mantenimiento: IconTool,
  'Repuestos e insumos': IconEngine,
  Reparadores: IconBuildingWarehouse,
  Personas: IconUsers,
  Geografía: IconMap,
  Monedas: IconCoin,
  Catálogos: IconCategory,
};
