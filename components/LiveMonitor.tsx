import React from 'react';
import { Transaction, RiskLevel } from '../types';
import { AlertCircle, CheckCircle, Clock, MapPin, CreditCard } from 'lucide-react';

interface LiveMonitorProps {
  transactions: Transaction[];
}

const LiveMonitor: React.FC<LiveMonitorProps> = ({ transactions }) => {
  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return 'text-cyber-danger shadow-[0_0_10px_rgba(255,95,95,0.4)]';
      case RiskLevel.HIGH: return 'text-orange-500';
      case RiskLevel.MEDIUM: return 'text-cyber-warning';
      default: return 'text-cyber-primary';
    }
  };

  const getRiskBg = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return 'bg-cyber-danger/10 border-cyber-danger/30';
      case RiskLevel.HIGH: return 'bg-orange-500/10 border-orange-500/30';
      case RiskLevel.MEDIUM: return 'bg-cyber-warning/10 border-cyber-warning/30';
      default: return 'bg-cyber-primary/5 border-cyber-primary/20';
    }
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h3 className="text-white font-mono text-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            LIVE FEED
          </h3>
          <p className="text-cyber-secondary text-xs font-mono mt-1">
            Monitoring incoming transaction stream...
          </p>
        </div>
        <div className="text-right text-xs font-mono text-cyber-primary animate-pulse">
          SCANNING_NETWORK_NODES...
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-cyber-light/30 text-cyber-secondary text-xs font-mono uppercase tracking-wider rounded-t-md border-b border-cyber-light">
        <div className="col-span-2">Time</div>
        <div className="col-span-3">Merchant</div>
        <div className="col-span-2">Amount</div>
        <div className="col-span-3">Location</div>
        <div className="col-span-2 text-right">Risk Score</div>
      </div>

      {/* Table Body - Scrollable */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-2 max-h-[600px] scrollbar-thin">
        {transactions.map((tx) => (
          <div 
            key={tx.id} 
            className={`grid grid-cols-12 gap-4 px-4 py-3 items-center rounded-sm border-l-2 transition-all hover:bg-cyber-light/20 ${getRiskBg(tx.riskLevel)} border-l-${tx.riskLevel === RiskLevel.LOW ? 'cyber-primary' : tx.riskLevel === RiskLevel.MEDIUM ? 'cyber-warning' : 'cyber-danger'}`}
          >
            <div className="col-span-2 font-mono text-xs text-cyber-secondary flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {tx.timestamp.split('T')[1].substring(0, 8)}
            </div>
            
            <div className="col-span-3">
              <div className="text-white text-sm font-semibold truncate flex items-center gap-2">
                <CreditCard className="w-3 h-3 text-cyber-secondary" />
                {tx.merchant}
              </div>
              <div className="text-[10px] text-cyber-secondary uppercase">{tx.category}</div>
            </div>

            <div className="col-span-2 font-mono text-white">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: tx.currency }).format(tx.amount)}
            </div>

            <div className="col-span-3 text-xs text-cyber-secondary flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              {tx.location}
            </div>

            <div className="col-span-2 text-right">
              <div className={`font-mono font-bold text-sm ${getRiskColor(tx.riskLevel)}`}>
                {tx.riskScore}/100
              </div>
              <div className="text-[10px] text-cyber-secondary flex justify-end items-center gap-1">
                {tx.flagged ? (
                  <span className="flex items-center gap-1 text-cyber-danger">
                    <AlertCircle className="w-3 h-3" /> FLAGGED
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-cyber-primary">
                    <CheckCircle className="w-3 h-3" /> CLEAN
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {transactions.length === 0 && (
          <div className="text-center py-20 text-cyber-secondary font-mono">
            Waiting for transaction stream...
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveMonitor;