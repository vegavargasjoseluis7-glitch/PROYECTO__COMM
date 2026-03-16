import { Incident, Report } from '../../types';
import { request } from '../core/http';

export const addReport = async (report: Report, incidents: Incident[]) => {
  await request('/reports', {
    method: 'POST',
    body: JSON.stringify({ report, incidents }),
  });
};
