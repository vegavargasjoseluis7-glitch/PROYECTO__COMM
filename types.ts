
export enum Role {
  SUPERVISOR = 'SUPERVISOR',
  MANAGER = 'MANAGER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface MineUnit {
  id: string;
  name: string;
  location: string;
}

export interface TariffItem {
  id: string;
  type: string;
  unitPrice: number;
  lastUpdated: string;
}

export interface Incident {
  id: string;
  reportId: string;
  type: string;
  quantity: number;
  unitPrice: number;
  totalCost: number;
  mineUnit: string;
  supervisorName: string;
  month: number;
  year: number;
}

export interface Report {
  id: string;
  supervisorId: string;
  supervisorName: string;
  mineUnitId: string;
  mineUnitName: string;
  month: number;
  year: number;
  uploadDate: string;
  incidentCount: number;
  totalCost: number;
  observations: string;
  fileName: string;
}

export interface AppState {
  currentUser: User | null;
  reports: Report[];
  incidents: Incident[];
  tariffs: TariffItem[];
  mineUnits: MineUnit[];
}
