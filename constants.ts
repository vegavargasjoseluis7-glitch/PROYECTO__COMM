
import { User, Role, MineUnit, TariffItem } from './types';

export const INITIAL_USER: User = {
  id: 'u1',
  name: 'Juan Pérez',
  email: 'juan.perez@miningcorp.com',
  role: Role.MANAGER
};

export const MINE_UNITS: MineUnit[] = [
  { id: 'm1', name: 'Cerro Verde', location: 'Arequipa' },
  { id: 'm2', name: 'Las Bambas', location: 'Apurímac' },
  { id: 'm3', name: 'Antamina', location: 'Ancash' },
  { id: 'm4', name: 'Yanacocha', location: 'Cajamarca' }
];

export const INITIAL_TARIFFS: TariffItem[] = [
  { id: 't1', type: 'Derrame de Hidrocarburos', unitPrice: 1500, lastUpdated: '2024-03-01' },
  { id: 't2', type: 'Exceso de Polvo PM10', unitPrice: 850, lastUpdated: '2024-02-15' },
  { id: 't3', type: 'Incumplimiento de EPP', unitPrice: 300, lastUpdated: '2024-03-10' },
  { id: 't4', type: 'Falla Mecánica Grave', unitPrice: 2500, lastUpdated: '2024-01-20' },
  { id: 't5', type: 'Residuos No Peligrosos', unitPrice: 120, lastUpdated: '2024-03-12' }
];

export const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];
