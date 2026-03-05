
import { AppState, Report, Incident, TariffItem, User, MineUnit } from '../types';
import { INITIAL_TARIFFS, MINE_UNITS } from '../constants';

const DB_KEY = 'mining_reports_db';

const getInitialData = (): AppState => {
  return {
    currentUser: null,
    reports: [],
    incidents: [],
    tariffs: INITIAL_TARIFFS,
    mineUnits: MINE_UNITS
  };
};

export const saveDB = (state: AppState) => {
  localStorage.setItem(DB_KEY, JSON.stringify(state));
};

export const loadDB = (): AppState => {
  const data = localStorage.getItem(DB_KEY);
  if (!data) return getInitialData();
  return JSON.parse(data);
};

export const addReport = (report: Report, newIncidents: Incident[]) => {
  const db = loadDB();
  db.reports.push(report);
  db.incidents.push(...newIncidents);
  saveDB(db);
};

export const importHistoricalData = (newReports: Report[], newIncidents: Incident[]) => {
  const db = loadDB();
  // Evitar duplicados simples por ID si el archivo se sube dos veces
  const existingReportIds = new Set(db.reports.map(r => r.id));
  const filteredNewReports = newReports.filter(r => !existingReportIds.has(r.id));
  
  const existingIncidentIds = new Set(db.incidents.map(i => i.id));
  const filteredNewIncidents = newIncidents.filter(i => !existingIncidentIds.has(i.id));

  db.reports = [...db.reports, ...filteredNewReports];
  db.incidents = [...db.incidents, ...filteredNewIncidents];
  saveDB(db);
};

export const updateTariff = (tariff: TariffItem) => {
  const db = loadDB();
  db.tariffs = db.tariffs.map(t => t.id === tariff.id ? tariff : t);
  saveDB(db);
};

export const deleteTariff = (id: string) => {
  const db = loadDB();
  db.tariffs = db.tariffs.filter(t => t.id !== id);
  saveDB(db);
};

export const createTariff = (tariff: TariffItem) => {
  const db = loadDB();
  db.tariffs.push(tariff);
  saveDB(db);
};
