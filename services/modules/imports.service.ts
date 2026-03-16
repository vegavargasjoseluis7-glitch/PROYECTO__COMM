import { Incident, Report } from '../../types';
import { request } from '../core/http';

export const importHistoricalData = async (reports: Report[], incidents: Incident[]) => {
  await request('/imports/historical', {
    method: 'POST',
    body: JSON.stringify({ reports, incidents }),
  });
};
