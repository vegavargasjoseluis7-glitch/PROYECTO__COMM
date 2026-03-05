
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ReportsList } from './components/ReportsList';
import { IncidentsList } from './components/IncidentsList';
import { TariffManagement } from './components/TariffManagement';
import { ReportsConsolidated } from './components/ReportsConsolidated';
import { DataImport } from './components/DataImport';
import { Login } from './components/Login';
import { User, AppState } from './types';
import { loadDB, saveDB } from './services/db';

export default function App() {
  const [db, setDb] = useState<AppState>(loadDB());
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [isLogged, setIsLogged] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is already logged
    if (db.currentUser) {
      setIsLogged(true);
    }
  }, [db.currentUser]);

  const handleLogin = (user: User) => {
    const updatedDb = { ...db, currentUser: user };
    setDb(updatedDb);
    saveDB(updatedDb);
    setIsLogged(true);
  };

  const handleLogout = () => {
    const updatedDb = { ...db, currentUser: null };
    setDb(updatedDb);
    saveDB(updatedDb);
    setIsLogged(false);
  };

  const refreshDb = () => {
    setDb(loadDB());
  };

  if (!isLogged) {
    return <Login onLogin={handleLogin} />;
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
