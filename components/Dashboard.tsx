
import React from 'react';
import { 
  FileText, 
  Users, 
  AlertTriangle, 
  DollarSign, 
  ArrowUpRight, 
  Plus, 
  TrendingUp, 
  History 
} from 'lucide-react';
// Fix: MONTHS is exported from constants, not types
import { AppState } from '../types';
import { MONTHS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  db: AppState;
  setView: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ db, setView }) => {
  const currentMonth = new Date().getMonth();
  const currentYear = 2024;

  const monthReports = db.reports.filter(r => r.month === currentMonth && r.year === currentYear);
  const totalIncidentsMonth = monthReports.reduce((acc, curr) => acc + curr.incidentCount, 0);
  const totalCostMonth = monthReports.reduce((acc, curr) => acc + curr.totalCost, 0);
  const activeSupervisors = new Set(db.reports.map(r => r.supervisorId)).size;

  const stats = [
    { label: 'Informes del Mes', value: monthReports.length, icon: FileText, color: 'bg-blue-500' },
    { label: 'Supervisores Activos', value: activeSupervisors, icon: Users, color: 'bg-emerald-500' },
    { label: 'Incidentes Totales', value: totalIncidentsMonth, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Costo Total Estimado', value: `$${totalCostMonth.toLocaleString()}`, icon: DollarSign, color: 'bg-blue-600' },
  ];

  const lastUploads = [...db.reports].sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()).slice(0, 5);

  const chartData = [
    { name: 'Cerro Verde', incidents: 12 },
    { name: 'Las Bambas', incidents: 19 },
    { name: 'Antamina', incidents: 8 },
    { name: 'Yanacocha', incidents: 15 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Panel de Control</h1>
          <p className="text-slate-500">Resumen operativo del mes de Mayo 2024</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setView('reports')}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-all font-medium"
          >
            <Plus size={20} />
            Subir Informe
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                +12% <ArrowUpRight size={12} />
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
              <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600" />
              Tendencia de Incidentes por Unidad
            </h2>
            <select className="bg-slate-50 border-none rounded-lg text-sm font-medium text-slate-600 px-3 py-1.5 outline-none">
              <option>Mayo 2024</option>
              <option>Abril 2024</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="incidents" radius={[6, 6, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563EB' : '#3B82F6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <History size={20} className="text-blue-600" />
              Cargas Recientes
            </h2>
          </div>
          <div className="space-y-5">
            {lastUploads.length > 0 ? lastUploads.map((report) => (
              <div key={report.id} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <FileText size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{report.mineUnitName}</p>
                  <p className="text-xs text-slate-500">Subido por {report.supervisorName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">${report.totalCost.toLocaleString()}</p>
                  <p className="text-xs text-slate-400">{new Date(report.uploadDate).toLocaleDateString()}</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-8">
                <p className="text-slate-400 text-sm">No hay cargas recientes</p>
              </div>
            )}
            <button 
              onClick={() => setView('reports')}
              className="w-full mt-4 py-2.5 text-blue-600 text-sm font-semibold border border-blue-100 rounded-xl hover:bg-blue-50 transition-all"
            >
              Ver Todo el Historial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
