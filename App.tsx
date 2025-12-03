import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LiveMonitor from './components/LiveMonitor';
import DeepScan from './components/DeepScan';
import { Transaction, DashboardStats, RiskLevel } from './types';
import { generateTransaction, generateInitialData } from './utils/generator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalTransactions: 0,
    flaggedCount: 0,
    blockedAmount: 0,
    activeMonitors: 12
  });

  // Initialize with some data
  useEffect(() => {
    const initial = generateInitialData(25);
    setTransactions(initial);
    updateStats(initial);
  }, []);

  // Simulate live data stream
  useEffect(() => {
    const interval = setInterval(() => {
      const newTx = generateTransaction();
      
      setTransactions(prev => {
        const updated = [newTx, ...prev].slice(0, 100); // Keep last 100
        updateStats(updated);
        return updated;
      });

    }, 3000); // New transaction every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const updateStats = (txs: Transaction[]) => {
    const flagged = txs.filter(t => t.riskLevel === RiskLevel.HIGH || t.riskLevel === RiskLevel.CRITICAL);
    setStats({
      totalTransactions: 12450 + txs.length, // Simulated total
      flaggedCount: flagged.length,
      blockedAmount: flagged.reduce((acc, curr) => acc + curr.amount, 0),
      activeMonitors: 12
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard transactions={transactions} stats={stats} />;
      case 'live':
        return <LiveMonitor transactions={transactions} />;
      case 'analyze':
        return <DeepScan />;
      default:
        return <Dashboard transactions={transactions} stats={stats} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;