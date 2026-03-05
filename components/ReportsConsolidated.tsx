
import React from 'react';
import { Download, FileText, PieChart, TrendingUp, BarChart2 } from 'lucide-react';
// Fix: MONTHS is exported from constants, not types
import { AppState } from '../types';
import { MONTHS } from '../constants';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Legend
} from 'recharts';

interface ReportsConsolidatedProps {
  db: AppState;
}

export const ReportsConsolidated: React.FC<ReportsConsolidatedProps> = ({ db }) => {
  // Mock trend data
  const trendData = [
    { month: 'Ene', costo: 4200, incidentes: 24 },
    { month: 'Feb', costo: 3800, incidentes: 18 },
    { month: 'Mar', costo: 5100, incidentes: 31 },
    { month: 'Abr', costo: 4600, incidentes: 22 },
    { month: 'May', costo: 6400, incidentes: 45 },
    { month: 'Jun', costo: 5200, incidentes: 28 },
  ];

  const totalConsolidatedCost = db.reports.reduce((acc, curr) => acc + curr.totalCost, 0);

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reportes Consolidados</h1>
          <p className="text-slate-500">Análisis financiero y operativo global</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl hover:bg-emerald-700 transition-all font-semibold shadow-sm">
          <Download size={20} />
          Descargar Excel Consolidado
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm col-span-2">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="text-blue-600" />
              Tendencia de Costos Operativos
            </h2>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="costo" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorCost)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-200">
            <h3 className="text-blue-100 text-sm font-medium">Acumulado Anual</h3>
            <p className="text-3xl font-bold mt-1">${totalConsolidatedCost.toLocaleString()}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-blue-100">
              <span className="bg-white/20 px-2 py-0.5 rounded-lg text-xs font-bold">+18.5%</span>
              vs año anterior
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-slate-800 font-bold mb-4 flex items-center gap-2">
              <PieChart size={18} className="text-blue-600" />
              Distribución por Unidad
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Cerro Verde', percent: 45, color: 'bg-blue-500' },
                { name: 'Las Bambas', percent: 30, color: 'bg-emerald-500' },
                { name: 'Antamina', percent: 25, color: 'bg-amber-500' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5 uppercase">
                    <span>{item.name}</span>
                    <span>{item.percent}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <BarChart2 className="text-blue-600" />
          Comparativo Mensual Detallado
        </h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line yAxisId="left" type="monotone" dataKey="costo" name="Costo ($)" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: '#2563EB' }} />
              <Line yAxisId="right" type="monotone" dataKey="incidentes" name="Num. Incidentes" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
