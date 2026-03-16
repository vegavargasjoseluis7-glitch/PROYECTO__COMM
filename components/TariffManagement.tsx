
import React, { useState } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { AppState, TariffItem } from '../types';
import { updateTariff, createTariff, deleteTariff } from '../services';

interface TariffManagementProps {
  db: AppState;
  onUpdate: () => Promise<void>;
}

export const TariffManagement: React.FC<TariffManagementProps> = ({ db, onUpdate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<TariffItem>>({});
  const [showAddForm, setShowAddForm] = useState(false);

  const handleEdit = (item: TariffItem) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  const handleSave = async () => {
    if (!editingId || !editForm.type || editForm.unitPrice === undefined || Number.isNaN(editForm.unitPrice)) {
      return;
    }

    try {
      await updateTariff({
        id: editingId,
        type: editForm.type,
        unitPrice: Number(editForm.unitPrice),
        lastUpdated: new Date().toISOString().split('T')[0]
      });
      setEditingId(null);
      await onUpdate();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo actualizar la tarifa';
      alert(message);
    }
  };

  const handleAdd = async () => {
    if (!editForm.type || editForm.unitPrice === undefined || Number.isNaN(editForm.unitPrice)) {
      return;
    }

    try {
      await createTariff({
        type: editForm.type,
        unitPrice: Number(editForm.unitPrice),
      });
      setShowAddForm(false);
      setEditForm({});
      await onUpdate();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo crear la tarifa';
      alert(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar este tipo de incidente del tarifario?')) {
      try {
        await deleteTariff(id);
        await onUpdate();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo eliminar la tarifa';
        alert(message);
      }
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tarifario de Incidentes</h1>
          <p className="text-slate-500">Define los costos unitarios para el cálculo automático de informes</p>
        </div>
        <button 
          onClick={() => {
            setShowAddForm(true);
            setEditForm({});
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-sm"
        >
          <Plus size={20} />
          Nuevo Precio
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Tipo de Incidente</th>
              <th className="px-6 py-4">Precio Unitario</th>
              <th className="px-6 py-4">Última Actualización</th>
              <th className="px-6 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {showAddForm && (
              <tr className="bg-blue-50/50">
                <td className="px-6 py-4">
                  <input 
                    type="text" 
                    placeholder="Nombre del tipo..."
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    value={editForm.type || ''}
                    onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                  />
                </td>
                <td className="px-6 py-4">
                  <input 
                    type="number" 
                    placeholder="Precio"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    value={editForm.unitPrice || ''}
                    onChange={(e) => setEditForm({...editForm, unitPrice: parseFloat(e.target.value)})}
                  />
                </td>
                <td className="px-6 py-4 text-sm text-slate-400 italic">Nuevo item</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={handleAdd} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"><Save size={18} /></button>
                  <button onClick={() => setShowAddForm(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
                </td>
              </tr>
            )}
            {db.tariffs.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  {editingId === item.id ? (
                    <input 
                      type="text" 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      value={editForm.type || ''}
                      onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                    />
                  ) : (
                    <span className="text-sm font-semibold text-slate-700">{item.type}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === item.id ? (
                    <input 
                      type="number" 
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      value={editForm.unitPrice || ''}
                      onChange={(e) => setEditForm({...editForm, unitPrice: parseFloat(e.target.value)})}
                    />
                  ) : (
                    <span className="text-sm font-bold text-slate-800">${item.unitPrice.toLocaleString()}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <RefreshCcw size={12} />
                    {item.lastUpdated}
                    {new Date(item.lastUpdated).getTime() > Date.now() - 604800000 && (
                      <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Reciente</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  {editingId === item.id ? (
                    <div className="space-x-1">
                      <button onClick={handleSave} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"><Save size={18} /></button>
                      <button onClick={() => setEditingId(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><X size={18} /></button>
                    </div>
                  ) : (
                    <div className="space-x-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
