
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ReportsList } from './components/ReportsList';
import { IncidentsList } from './components/IncidentsList';
import { TariffManagement } from './components/TariffManagement';
import { ReportsConsolidated } from './components/ReportsConsolidated';
import { DataImport } from './components/DataImport';
import { Login } from './components/Login';
import { AppState } from './types';
import { emptyState, hasSession, loadDB, login, logout, register } from './services';

export default function App() {
  const [db, setDb] = useState<AppState>(emptyState());
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [isLogged, setIsLogged] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const bootstrap = async () => {
      if (!hasSession()) {
        setIsLoading(false);
        return;
      }

      try {
        const remoteDb = await loadDB();
        setDb(remoteDb);
        setIsLogged(Boolean(remoteDb.currentUser));
      } catch (error) {
        logout();
        setDb(emptyState());
        setIsLogged(false);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrap();
  }, []);

  const refreshDb = async () => {
    const remoteDb = await loadDB();
    setDb(remoteDb);
  };

  const handleLogin = async (email: string, password: string) => {
    await login(email, password);
    await refreshDb();
    setIsLogged(true);
  };

  const handleRegister = async (name: string, email: string, password: string) => {
    await register(name, email, password);
    await refreshDb();
    setIsLogged(true);
  };

  const handleLogout = () => {
    logout();
    setDb(emptyState());
    setIsLogged(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-500 text-sm">Conectando con el servidor...</div>
      </div>
    );
  }

  if (!isLogged) {
    return <Login onLogin={handleLogin} onRegister={handleRegister} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard db={db} setView={setCurrentView} />;
      case 'reports': return <ReportsList db={db} onUpdate={refreshDb} />;
      case 'incidents': return <IncidentsList db={db} />;
      case 'tariff': return <TariffManagement db={db} onUpdate={refreshDb} />;
      case 'consolidated': return <ReportsConsolidated db={db} />;
      case 'import': return <DataImport db={db} onUpdate={refreshDb} />;
      default: return <Dashboard db={db} setView={setCurrentView} />;
    }
  };

  return (
    <Layout 
      currentUser={db.currentUser!} 
      currentView={currentView} 
      setView={setCurrentView}
      onLogout={handleLogout}
    >
      {renderView()}
    </Layout>
  );
}
