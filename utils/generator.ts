import { Transaction, RiskLevel } from '../types';

const LOCATIONS = ['New York, US', 'London, UK', 'Tokyo, JP', 'Lagos, NG', 'Berlin, DE', 'San Francisco, US', 'Moscow, RU', 'Sydney, AU'];
const MERCHANTS = ['Amazon', 'Walmart', 'Apple Store', 'Starbucks', 'Uber', 'Target', 'Best Buy', 'Netflix', 'Unknown Vendor', 'Crypto Exchange'];
const CATEGORIES = ['Retail', 'Electronics', 'Dining', 'Transport', 'Entertainment', 'Digital Services'];

export const generateTransaction = (): Transaction => {
  const isFraud = Math.random() > 0.85; // 15% chance of high risk
  
  const amount = isFraud 
    ? Math.floor(Math.random() * 5000) + 500 
    : Math.floor(Math.random() * 200) + 10;

  let riskScore = isFraud 
    ? Math.floor(Math.random() * 50) + 50 
    : Math.floor(Math.random() * 30);
  
  // Ensure risk level matches score
  let riskLevel = RiskLevel.LOW;
  if (riskScore > 85) riskLevel = RiskLevel.CRITICAL;
  else if (riskScore > 65) riskLevel = RiskLevel.HIGH;
  else if (riskScore > 35) riskLevel = RiskLevel.MEDIUM;

  const merchant = MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)];

  return {
    id: `TXN-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
    timestamp: new Date().toISOString(),
    amount: amount,
    currency: 'USD',
    merchant: merchant,
    location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    cardHolder: 'John Doe',
    category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
    riskScore: riskScore,
    riskLevel: riskLevel,
    flagged: riskLevel === RiskLevel.HIGH || riskLevel === RiskLevel.CRITICAL
  };
};

export const generateInitialData = (count: number): Transaction[] => {
  return Array.from({ length: count }, () => {
    const tx = generateTransaction();
    // Spread timestamps out a bit
    const time = new Date();
    time.setMinutes(time.getMinutes() - Math.floor(Math.random() * 60));
    tx.timestamp = time.toISOString();
    return tx;
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};