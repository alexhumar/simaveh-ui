import type { TablerIcon } from '@tabler/icons-react';
import IconBuildingWarehouse from '@tabler/icons-react/icons/IconBuildingWarehouse';
import IconCar from '@tabler/icons-react/icons/IconCar';
import IconCategory from '@tabler/icons-react/icons/IconCategory';
import IconCoin from '@tabler/icons-react/icons/IconCoin';
import IconEngine from '@tabler/icons-react/icons/IconEngine';
import IconMap from '@tabler/icons-react/icons/IconMap';
import IconTool from '@tabler/icons-react/icons/IconTool';
import IconUsers from '@tabler/icons-react/icons/IconUsers';
import type { MenuGroup } from '../entities/config';

/**
 * Icono de cada grupo del menu (tambien en los items de "Mis datos" y en las tarjetas del inicio).
 * Vive aca y no en `config.ts` para que la configuracion de entidades no dependa de React.
 * Los iconos se importan de a uno (`@tabler/icons-react/icons/...`), no desde el barrel del paquete.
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
