import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Transaction, RiskLevel } from '../types';
import { TrendingUp, ShieldCheck, AlertTriangle, DollarSign, Activity, AlertOctagon } from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  stats: any;
}

const StatCard = ({ title, value, subtext, icon: Icon, color, borderColor }: any) => (
  <div className={`bg-cyber-dark border ${borderColor || 'border-cyber-light'} p-6 rounded-lg shadow-lg relative overflow-hidden group hover:bg-cyber-light/20 transition-all duration-300`}>
    <div className={`absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon className="w-24 h-24" />
    </div>
    <div className="relative z-10">
      <h3 className="text-cyber-secondary font-mono text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
        <Icon className="w-4 h-4" /> {title}
      </h3>
      <div className="text-3xl font-bold text-white font-mono mb-1 tracking-tight">{value}</div>
      <p className={`text-xs font-mono ${color.replace('text-', 'text-opacity-80 text-')}`}>{subtext}</p>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-cyber-dark border border-cyber-primary p-3 rounded shadow-[0_0_15px_rgba(100,255,218,0.1)] backdrop-blur-md">
        <p className="text-cyber-primary font-mono text-xs mb-1">{label}</p>
        <p className="text-white font-bold text-sm font-mono">
          {payload[0].value} {payload[0].name === 'amount' ? '$' : ''}
        </p>
      </div>
    );
  }
  return null;
};

const Dashboard: React.FC<DashboardProps> = ({ transactions, stats }) => {
  // Prepare data for charts (last 20 transactions)
  const data = [...transactions].reverse().slice(-20).map(t => ({
    time: t.timestamp.split('T')[1].substring(0, 8),
    amount: t.amount,
    risk: t.riskScore
  }));

  const riskDistribution = [
    { name: 'LOW', value: transactions.filter(t => t.riskLevel === RiskLevel.LOW).length, color: '#64ffda' },
    { name: 'MED', value: transactions.filter(t => t.riskLevel === RiskLevel.MEDIUM).length, color: '#ffd700' },
    { name: 'HIGH', value: transactions.filter(t => t.riskLevel === RiskLevel.HIGH).length, color: '#ff5f5f' },
    { name: 'CRIT', value: transactions.filter(t => t.riskLevel === RiskLevel.CRITICAL).length, color: '#ff003c' },
  ];

  const recentAlerts = transactions
    .filter(t => t.riskLevel === RiskLevel.HIGH || t.riskLevel === RiskLevel.CRITICAL)
    .slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Scanned" 
          value={stats.totalTransactions.toLocaleString()} 
          subtext="Transactions processed"
          icon={TrendingUp}
          color="text-cyber-primary"
          borderColor="border-cyber-primary/30"
        />
        <StatCard 
          title="Threats Blocked" 
          value={stats.flaggedCount} 
          subtext="High confidence detections"
          icon={AlertTriangle}
          color="text-cyber-danger"
          borderColor="border-cyber-danger/30"
        />
        <StatCard 
          title="Value Protected" 
          value={`$${stats.blockedAmount.toLocaleString()}`} 
          subtext="Prevented fraud loss"
          icon={ShieldCheck}
          color="text-green-400"
          borderColor="border-green-400/30"
        />
        <StatCard 
          title="Active Volume" 
          value={`$${transactions.reduce((acc, t) => acc + t.amount, 0).toLocaleString()}`} 
          subtext="Real-time flow"
          icon={DollarSign}
          color="text-blue-400"
          borderColor="border-blue-400/30"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Traffic Chart */}
        <div className="lg:col-span-2 bg-cyber-dark border border-cyber-light p-6 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-primary to-transparent opacity-50"></div>
          <h3 className="text-white font-mono text-sm tracking-widest mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyber-primary" /> TRANSACTION TRAFFIC
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64ffda" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#64ffda" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#112240" vertical={false} />
                <XAxis dataKey="time" stroke="#8892b0" fontSize={10} tickMargin={10} tickFormatter={(val) => val.substring(3, 8)} />
                <YAxis stroke="#8892b0" fontSize={10} tickFormatter={(val) => `$${val}`} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#64ffda" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution & Alerts */}
        <div className="space-y-6">
          <div className="bg-cyber-dark border border-cyber-light p-6 rounded-lg h-[200px]">
            <h3 className="text-white font-mono text-sm tracking-widest mb-4 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-cyber-warning" /> THREAT DISTRIBUTION
            </h3>
            <div className="h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#112240" horizontal={false} />
                  <XAxis type="number" stroke="#8892b0" fontSize={10} hide />
                  <YAxis dataKey="name" type="category" stroke="#8892b0" fontSize={10} width={40} />
                  <Tooltip 
                     cursor={{fill: '#112240'}}
                     contentStyle={{ backgroundColor: '#0a192f', borderColor: '#64ffda', color: '#fff' }}
                  />
                  <Bar dataKey="value" barSize={15} radius={[0, 4, 4, 0]}>
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Alerts List */}
          <div className="bg-cyber-dark border border-cyber-danger/30 p-4 rounded-lg flex-1">
            <h3 className="text-cyber-danger font-mono text-sm tracking-widest mb-3 flex items-center justify-between">
              <span>RECENT ALERTS</span>
              <span className="w-2 h-2 rounded-full bg-cyber-danger animate-pulse"></span>
            </h3>
            <div className="space-y-3">
              {recentAlerts.length === 0 ? (
                <div className="text-cyber-secondary text-xs font-mono py-4 text-center">No active threats detected</div>
              ) : (
                recentAlerts.map(alert => (
                  <div key={alert.id} className="flex justify-between items-center border-b border-cyber-light/50 pb-2 last:border-0">
                    <div>
                      <div className="text-white font-mono text-xs font-bold">{alert.merchant}</div>
                      <div className="text-cyber-secondary text-[10px]">{alert.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-cyber-danger font-mono text-xs font-bold">{alert.riskScore}%</div>
                      <div className="text-cyber-secondary text-[10px]">${alert.amount}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;