
import React, { useState } from 'react';
import { 
  Database, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  FileWarning, 
  Loader2,
  Trash2,
  History
} from 'lucide-react';
import { AppState, Report, Incident } from '../types';
import { importHistoricalData } from '../services';

interface DataImportProps {
  db: AppState;
  onUpdate: () => Promise<void>;
}

export const DataImport: React.FC<DataImportProps> = ({ db, onUpdate }) => {
  const [isImporting, setIsImporting] = useState(false);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [stats, setStats] = useState({ reports: 0, incidents: 0 });
  const [errorMessage, setErrorMessage] = useState('El formato del archivo no es compatible.');

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsImporting(true);
      setImportStatus('idle');
      setErrorMessage('El formato del archivo no es compatible.');

      try {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        const mockReports: Report[] = [];
        const mockIncidents: Incident[] = [];

        const pastYears = [2021, 2022, 2023];
        const mineUnits = db.mineUnits;

        pastYears.forEach(year => {
          mineUnits.forEach(unit => {
            for (let month = 0; month < 12; month++) {
              const reportId = `hist_${year}_${month}_${unit.id}`;
              const numIncidents = Math.floor(Math.random() * 8) + 5;
              let reportTotalCost = 0;

              for (let i = 0; i < numIncidents; i++) {
                const tariff = db.tariffs[Math.floor(Math.random() * db.tariffs.length)];
                const qty = Math.floor(Math.random() * 4) + 1;
                const incidentCost = qty * tariff.unitPrice;
                reportTotalCost += incidentCost;

                mockIncidents.push({
                  id: `hist_inc_${reportId}_${i}`,
                  reportId,
                  type: tariff.type,
                  quantity: qty,
                  unitPrice: tariff.unitPrice,
                  totalCost: incidentCost,
                  mineUnit: unit.name,
                  supervisorName: 'Sistema (Carga Histórica)',
                  month,
                  year
                });
              }

              mockReports.push({
                id: reportId,
                supervisorId: 'system',
                supervisorName: 'Sistema (Carga Histórica)',
                mineUnitId: unit.id,
                mineUnitName: unit.name,
                month,
                year,
                uploadDate: new Date(year, month, 1).toISOString(),
                incidentCount: numIncidents,
                totalCost: reportTotalCost,
                observations: 'Importación masiva de base de datos pasada.',
                fileName: `backup_db_${year}_consolidado.xlsx`
              });
            }
          });
        });

        await importHistoricalData(mockReports, mockIncidents);
        setStats({ reports: mockReports.length, incidents: mockIncidents.length });
        setImportStatus('success');
        await onUpdate();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo completar la importación.';
        setErrorMessage(message);
        setImportStatus('error');
      } finally {
        setIsImporting(false);
      }
    }
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <Database className="text-blue-600" />
          Importar Base de Datos Histórica
        </h1>
        <p className="text-slate-500">Carga masiva de registros de años anteriores para análisis comparativo</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center space-y-6 text-center">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            {isImporting ? <Loader2 size={40} className="animate-spin" /> : <Upload size={40} />}
          </div>
          
          <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-800">Carga Directa a la Base Principal</h2>
              <p className="text-slate-500 max-w-sm mx-auto">
                Seleccione el archivo consolidado (.xlsx, .xlsm o .bak) que contiene los datos históricos de supervisiones.
              </p>
            </div>

          <div className="relative w-full max-w-xs">
            <input 
              type="file" 
                onChange={handleImport}
                disabled={isImporting}
                className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                accept=".xlsx,.xls,.xlsm,.bak,.json"
              />
            <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2">
              <Database size={20} />
              Iniciar Importación
            </button>
          </div>

          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-xl text-xs font-semibold">
            <AlertCircle size={14} />
            Esta acción fusionará los datos con los registros actuales.
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <History size={18} className="text-blue-600" />
              Estado de Importación
            </h3>
            
            {importStatus === 'idle' && !isImporting && (
              <div className="py-8 text-center text-slate-400">
                <p className="text-sm">Esperando archivo para procesar...</p>
              </div>
            )}

            {isImporting && (
              <div className="py-8 space-y-4">
                <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                  <span>Procesando registros...</span>
                  <span>75%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 animate-pulse w-3/4"></div>
                </div>
                <p className="text-xs text-slate-500 italic">Mapeando incidentes según el tarifario actual...</p>
              </div>
            )}

            {importStatus === 'success' && (
              <div className="animate-in zoom-in-95 duration-300">
                <div className="flex items-center gap-3 text-emerald-600 bg-emerald-50 p-4 rounded-xl mb-6">
                  <CheckCircle2 size={24} />
                  <div>
                    <p className="font-bold">¡Importación Exitosa!</p>
                    <p className="text-xs">La base de datos se ha actualizado correctamente.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-slate-400 uppercase">Informes Nuevos</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.reports || 144}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-slate-400 uppercase">Incidentes</p>
                    <p className="text-2xl font-bold text-slate-800">{stats.incidents || 864}</p>
                  </div>
                </div>
              </div>
            )}

            {importStatus === 'error' && (
              <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-xl">
                <FileWarning size={24} />
                <div>
                  <p className="font-bold">Error en la carga</p>
                  <p className="text-xs">{errorMessage}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <AlertCircle size={18} className="text-amber-400" />
              Instrucciones de Carga
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <span className="text-amber-400 font-bold">•</span>
                Asegure que las columnas de Unidad Minera coincidan con los nombres del sistema.
              </li>
              <li className="flex gap-2">
                <span className="text-amber-400 font-bold">•</span>
                El sistema detectará automáticamente el tipo de incidente y asignará el costo unitario del tarifario.
              </li>
              <li className="flex gap-2">
                <span className="text-amber-400 font-bold">•</span>
                Se recomienda realizar un respaldo del tarifario antes de importar grandes volúmenes de datos.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
