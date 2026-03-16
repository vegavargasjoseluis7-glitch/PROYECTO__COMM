import { AppState } from '../../types';
import { request } from '../core/http';
import { hasSession } from './auth.service';

export const emptyState = (): AppState => ({
  currentUser: null,
  reports: [],
  incidents: [],
  tariffs: [],
  mineUnits: [],
});

export const loadDB = async (): Promise<AppState> => {
  if (!hasSession()) {
    return emptyState();
  }

  return request<AppState>('/bootstrap');
};
