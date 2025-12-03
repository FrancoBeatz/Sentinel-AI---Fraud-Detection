export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Transaction {
  id: string;
  timestamp: string;
  amount: number;
  currency: string;
  merchant: string;
  location: string;
  cardHolder: string;
  category: string;
  riskScore: number; // 0 to 100
  riskLevel: RiskLevel;
  flagged: boolean;
}

export interface AnalysisResponse {
  riskScore: number;
  riskLevel: RiskLevel;
  reasoning: string[];
  recommendation: string;
}

export interface DashboardStats {
  totalTransactions: number;
  flaggedCount: number;
  blockedAmount: number;
  activeMonitors: number;
}