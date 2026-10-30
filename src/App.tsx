import React, { useState, useEffect } from 'react';
import { authService, AuthSession } from './services/authService';
import { LoginPage } from './pages/LoginPage';
import { Layout } from './components/layout/Layout';
import { NewInspectionPage } from './pages/NewInspectionPage';
import { HistoryPage } from './pages/HistoryPage';

export const App: React.FC = () => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Check saved session on app load
    const saved = authService.getCurrentSession();
    if (saved) {
      setSession(saved);
    }
    setIsInitializing(false);
  }, []);

  const handleLoginSuccess = (newSession: AuthSession) => {
    setSession(newSession);
  };

  const handleLogout = async () => {
    await authService.logout();
    setSession(null);
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Step 1 of flow: Workshop login
  if (!session) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Layout
      shop={session.shop}
      userName={session.user.fullName}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={handleLogout}
    >
      {activeTab === 'new' ? (
        <NewInspectionPage
          shopId={session.shop.id}
          onNavigateToHistory={() => setActiveTab('history')}
        />
      ) : (
        <HistoryPage
          onNewInspection={() => setActiveTab('new')}
        />
      )}
    </Layout>
  );
};

export default App;
