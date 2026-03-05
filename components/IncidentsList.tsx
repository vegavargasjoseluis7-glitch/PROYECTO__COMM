
import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, Download } from 'lucide-react';
// Fix: MONTHS is exported from constants, not types
import { AppState } from '../types';
import { MONTHS } from '../constants';

interface IncidentsListProps {
  db: AppState;
}

export const IncidentsList: React.FC<IncidentsListProps> = ({ db }) => {
  const [filterType, setFilterType] = useState('All');
  const [filterMine, setFilterMine] = useState('All');

  const filteredIncidents = db.incidents.filter(i => {
    return (filterType === 'All' || i.type === filterType) &&
           (filterMine === 'All' || i.mineUnit === filterMine);
  });

  return (
    <div className="animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Incidentes Registrados</h1>
          <p className="text-slate-500">Histórico consolidado de todos los incidentes procesados</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-all font-semibold">
          <Download size={20} />
          Reporte Excel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase">Filtrar por Unidad</label>
          <select 
            value={filterMine}
            onChange={(e) => setFilterMine(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-lg p-2 text-sm outline-none"
          >
            <option value="All">Todas las Unidades</option>
            {db.mineUnits.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
          </select>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase">Tipo de Incidente</label>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-lg p-2 text-sm outline-none"
          >
            <option value="All">Todos los Tipos</option>
            {db.tariffs.map(t => <option key={t.id} value={t.type}>{t.type}</option>)}
          </select>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 md:col-span-2">
          <label className="text-xs font-bold text-slate-500 uppercase">Búsqueda Rápida</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Escribe para buscar..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Tipo Incidente</th>
                <th className="px-6 py-4">Unidad Minera</th>
                <th className="px-6 py-4">Cantidad</th>
                <th className="px-6 py-4">Precio Unit.</th>
                <th className="px-6 py-4">Periodo</th>
                <th className="px-6 py-4 text-right">Costo Total</th>
                <th className="px-6 py-4">Supervisor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredIncidents.length > 0 ? filteredIncidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={16} className="text-amber-500" />
                      <span className="text-sm font-semibold text-slate-700">{incident.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{incident.mineUnit}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-800 bg-slate-100 px-2 py-1 rounded">{incident.quantity}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">${incident.unitPrice.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{MONTHS[incident.month]} {incident.year}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-bold text-slate-800">${incident.totalCost.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-slate-500">{incident.supervisorName}</span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    No hay incidentes que coincidan con los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
