import React, { useState } from 'react';
import { ShieldAlert, Activity, LayoutDashboard, Search, Menu, X, Lock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'live', label: 'Live Monitor', icon: Activity },
    { id: 'analyze', label: 'Deep Scan', icon: Search },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-cyber-secondary font-sans relative">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-cyber-dark border-b border-cyber-light z-50">
        <div className="flex items-center gap-2 text-cyber-primary font-mono font-bold">
          <ShieldAlert className="w-6 h-6" />
          <span>SENTINEL.AI</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-cyber-primary">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 w-64 bg-cyber-dark border-r border-cyber-light transition-transform duration-300 z-40 flex flex-col`}
      >
        <div className="p-6 hidden md:flex items-center gap-3 text-cyber-primary border-b border-cyber-light bg-cyber-black/50">
          <ShieldAlert className="w-8 h-8 animate-pulse" />
          <div>
            <h1 className="font-mono font-bold text-lg tracking-wider">SENTINEL</h1>
            <p className="text-xs text-cyber-secondary font-mono">FRAUD DETECTOR v2.0</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 font-mono text-sm
                  ${isActive 
                    ? 'bg-cyber-primary/10 text-cyber-primary border-l-2 border-cyber-primary shadow-[0_0_10px_rgba(100,255,218,0.1)]' 
                    : 'hover:bg-cyber-light hover:text-white'}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-cyber-light bg-cyber-black/30">
          <div className="flex items-center gap-2 text-xs font-mono text-cyber-secondary mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            SYSTEM ONLINE
          </div>
          <div className="text-[10px] text-gray-500 font-mono">
            SECURE CONNECTION <Lock className="inline w-3 h-3 ml-1" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen relative bg-cyber-black bg-opacity-90">
        {/* Header Overlay */}
        <div className="sticky top-0 z-30 bg-cyber-black/90 backdrop-blur-sm border-b border-cyber-light p-6 flex justify-between items-center">
          <h2 className="text-2xl font-mono text-white font-bold tracking-tight">
            {navItems.find(n => n.id === activeTab)?.label.toUpperCase()}
          </h2>
          <div className="hidden md:flex items-center gap-4 text-sm font-mono text-cyber-primary">
            <span>CPU: 12%</span>
            <span>MEM: 4.2GB</span>
            <span className="text-cyber-danger">THREATS: LOW</span>
          </div>
        </div>

        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;