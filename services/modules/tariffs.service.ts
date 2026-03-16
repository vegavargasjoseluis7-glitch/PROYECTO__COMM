import { TariffItem } from '../../types';
import { request } from '../core/http';

export const updateTariff = async (tariff: TariffItem) => {
  await request(`/tariffs/${tariff.id}`, {
    method: 'PUT',
    body: JSON.stringify({ type: tariff.type, unitPrice: tariff.unitPrice }),
  });
};

export const deleteTariff = async (id: string) => {
  await request(`/tariffs/${id}`, {
    method: 'DELETE',
  });
};

export const createTariff = async (tariff: Pick<TariffItem, 'type' | 'unitPrice'>) => {
  await request('/tariffs', {
    method: 'POST',
    body: JSON.stringify({ type: tariff.type, unitPrice: tariff.unitPrice }),
  });
};
