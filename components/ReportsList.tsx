
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  FileSpreadsheet, 
  X,
  Upload,
  AlertCircle,
  ChevronRight,
  FileCheck
} from 'lucide-react';
import { AppState, Report, Incident } from '../types';
import { MONTHS } from '../constants';
import { addReport } from '../services';

interface ReportsListProps {
  db: AppState;
  onUpdate: () => Promise<void>;
}

export const ReportsList: React.FC<ReportsListProps> = ({ db, onUpdate }) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedMine, setSelectedMine] = useState(db.mineUnits[0].id);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [observations, setObservations] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Generar lista de años (últimos 5 años)
  const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;
    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const mine = db.mineUnits.find(m => m.id === selectedMine);
      if (!mine || !db.currentUser) {
        throw new Error('No hay datos de sesión o unidad minera disponibles');
      }

      const numIncidents = Math.floor(Math.random() * 5) + 3;
      const reportId = Math.random().toString(36).substr(2, 9);
      
      const newIncidents: Incident[] = Array.from({ length: numIncidents }).map(() => {
        const tariff = db.tariffs[Math.floor(Math.random() * db.tariffs.length)];
        const qty = Math.floor(Math.random() * 5) + 1;
        return {
          id: Math.random().toString(36).substr(2, 9),
          reportId,
          type: tariff.type,
          quantity: qty,
          unitPrice: tariff.unitPrice,
          totalCost: qty * tariff.unitPrice,
          mineUnit: mine.name,
          supervisorName: db.currentUser.name,
          month: selectedMonth,
          year: selectedYear
        };
      });

      const totalCost = newIncidents.reduce((sum, i) => sum + i.totalCost, 0);

      const newReport: Report = {
        id: reportId,
        supervisorId: db.currentUser.id,
        supervisorName: db.currentUser.name,
        mineUnitId: selectedMine,
        mineUnitName: mine.name,
        month: selectedMonth,
        year: selectedYear,
        uploadDate: new Date().toISOString(),
        incidentCount: numIncidents,
        totalCost,
        observations,
        fileName: selectedFile.name
      };

      await addReport(newReport, newIncidents);
      setShowUploadModal(false);
      setSelectedFile(null);
      setObservations('');
      await onUpdate();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo subir el reporte';
      alert(message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Informes Mensuales</h1>
          <p className="text-slate-500">Gestiona y consulta los reportes cargados al sistema</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-sm"
        >
          <Plus size={20} />
          Nuevo Informe
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por supervisor o unidad..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-lg transition-all border border-slate-100">
              <Filter size={18} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-all border border-slate-100 text-sm">
              <Download size={18} />
              Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Supervisor</th>
                <th className="px-6 py-4">Unidad Minera</th>
                <th className="px-6 py-4">Mes / Año</th>
                <th className="px-6 py-4">Fecha Carga</th>
                <th className="px-6 py-4">Incidentes</th>
                <th className="px-6 py-4 text-right">Costo Total</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {db.reports.length > 0 ? db.reports.map((report) => (
                <tr key={report.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                        {report.supervisorName.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{report.supervisorName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{report.mineUnitName}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700">{MONTHS[report.month]} {report.year}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(report.uploadDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                      {report.incidentCount} registros
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-slate-800">
                    ${report.totalCost.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <FileSpreadsheet size={48} className="text-slate-200" />
                      <p>No se han encontrado informes</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Cargar Informe Mensual</h2>
              <button onClick={() => !isProcessing && setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleUpload} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Unidad Minera</label>
                  <select 
                    value={selectedMine} 
                    onChange={(e) => setSelectedMine(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  >
                    {db.mineUnits.map(unit => (
                      <option key={unit.id} value={unit.id}>{unit.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Periodo</label>
                  <div className="flex gap-2">
                    <select 
                      value={selectedMonth} 
                      onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      {MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
                    </select>
                    <select 
                      value={selectedYear} 
                      onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                      className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Archivo Excel Actualizado</label>
                <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-slate-50 hover:bg-slate-100 hover:border-blue-300 transition-all cursor-pointer overflow-hidden">
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    accept=".xlsx,.xls"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  {selectedFile ? (
                    <div className="flex flex-col items-center gap-2 animate-in zoom-in-95">
                      <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
                        <FileCheck size={28} />
                      </div>
                      <p className="text-sm font-bold text-slate-800">{selectedFile.name}</p>
                      <p className="text-xs text-slate-500">Haga clic para cambiar el archivo</p>
                    </div>
                  ) : (
                    <>
                      <div className="bg-white p-3 rounded-full shadow-sm text-blue-600">
                        <Upload size={24} />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-semibold text-slate-700">Selecciona el informe mensual</p>
                        <p className="text-xs text-slate-500 mt-1">Formatos .xlsx, .xls de fecha reciente</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Observaciones</label>
                <textarea 
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Detalles adicionales sobre el reporte..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all min-h-[100px]"
                ></textarea>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl flex gap-3">
                <AlertCircle className="text-blue-600 shrink-0" size={20} />
                <p className="text-xs text-blue-700 leading-relaxed">
                  Asegúrese que el archivo corresponda al periodo seleccionado: <strong>{MONTHS[selectedMonth]} {selectedYear}</strong>.
                </p>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  disabled={isProcessing}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  disabled={isProcessing || !selectedFile}
                  className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Procesando...
                    </>
                  ) : (
                    <>Subir Documento</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
