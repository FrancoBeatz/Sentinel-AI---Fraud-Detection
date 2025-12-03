import React, { useState } from 'react';
import { analyzeTransaction } from '../services/geminiService';
import { AnalysisResponse, RiskLevel } from '../types';
import { Search, ShieldAlert, FileText, Cpu, ChevronRight, Terminal, AlertTriangle, Check, Loader } from 'lucide-react';

const DeepScan: React.FC = () => {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setResult(null);
    try {
      const data = await analyzeTransaction(input);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const sampleData = `Transaction ID: TXN-884210
Amount: $4,500.00
Merchant: Apple Store
Location: Lagos, Nigeria
Card Holder Location: New York, USA
Time: 03:15 AM
Category: Electronics
Previous Transaction: 2 hours ago in New York ($12.50)`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Input Section */}
      <div className="space-y-4">
        <div className="bg-cyber-dark border border-cyber-light p-6 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Search className="w-24 h-24 text-cyber-primary" />
          </div>
          
          <h3 className="text-white font-mono text-lg mb-2 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyber-primary" />
            MANUAL_OVERRIDE_INPUT
          </h3>
          <p className="text-cyber-secondary text-sm mb-4 font-mono">
            Enter raw transaction logs for deep heuristic analysis.
          </p>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-64 bg-black/40 border border-cyber-light rounded p-4 text-cyber-primary font-mono text-sm focus:border-cyber-primary focus:outline-none focus:ring-1 focus:ring-cyber-primary transition-all resize-none mb-4 placeholder-cyber-secondary/30"
            placeholder="Paste transaction metadata JSON or text blob here..."
          />

          <div className="flex gap-4">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !input}
              className={`flex-1 flex items-center justify-center gap-2 bg-cyber-primary/10 border border-cyber-primary text-cyber-primary py-3 px-6 rounded font-mono font-bold uppercase tracking-wider hover:bg-cyber-primary hover:text-cyber-black transition-all duration-300 ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" /> Analyzing...
                </>
              ) : (
                <>
                  <Cpu className="w-5 h-5" /> Execute Scan
                </>
              )}
            </button>
            <button
              onClick={() => setInput(sampleData)}
              className="px-4 py-3 border border-cyber-secondary text-cyber-secondary rounded hover:border-white hover:text-white transition-colors font-mono text-xs"
            >
              Load Sample
            </button>
          </div>
        </div>

        {/* System Status Log (Decorative) */}
        <div className="bg-black/30 border border-cyber-light/30 p-4 rounded font-mono text-xs space-y-2 h-40 overflow-hidden relative">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
            <div className="text-cyber-secondary opacity-50">System ready...</div>
            <div className="text-cyber-secondary opacity-50">Gemini-2.5-Flash model loaded.</div>
            <div className="text-cyber-secondary opacity-50">Waiting for input stream...</div>
            {isAnalyzing && (
                <>
                    <div className="text-cyber-primary">Uploading payload to neural engine...</div>
                    <div className="text-cyber-primary">Parsing contexts...</div>
                    <div className="text-cyber-primary">Evaluating risk vectors...</div>
                </>
            )}
        </div>
      </div>

      {/* Output Section */}
      <div className="relative">
        {result ? (
          <div className="bg-cyber-dark border border-cyber-light rounded-lg p-1 h-full animate-fade-in relative overflow-hidden">
             {/* Decorative corner markers */}
             <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-primary"></div>
             <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-primary"></div>
             <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-primary"></div>
             <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-primary"></div>

            <div className="h-full bg-black/40 p-6 flex flex-col">
              <div className="flex items-center justify-between mb-8 border-b border-cyber-light pb-4">
                <h3 className="text-white font-mono text-xl tracking-widest">ANALYSIS_REPORT</h3>
                <div className={`px-4 py-1 rounded font-mono font-bold text-sm ${
                  result.riskLevel === RiskLevel.CRITICAL ? 'bg-cyber-danger text-black' :
                  result.riskLevel === RiskLevel.HIGH ? 'bg-orange-500 text-black' :
                  result.riskLevel === RiskLevel.MEDIUM ? 'bg-cyber-warning text-black' :
                  'bg-cyber-primary text-black'
                }`}>
                  {result.riskLevel}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="text-center p-6 border border-cyber-light/30 rounded bg-cyber-light/5">
                  <div className="text-cyber-secondary font-mono text-xs uppercase mb-2">Risk Score</div>
                  <div className={`text-5xl font-bold font-mono ${
                    result.riskScore > 75 ? 'text-cyber-danger' :
                    result.riskScore > 50 ? 'text-orange-500' :
                    result.riskScore > 25 ? 'text-cyber-warning' :
                    'text-cyber-primary'
                  }`}>
                    {result.riskScore}
                  </div>
                </div>
                
                <div className="p-4 border border-cyber-light/30 rounded bg-cyber-light/5 flex flex-col justify-center">
                    <div className="text-cyber-secondary font-mono text-xs uppercase mb-2">Recommendation</div>
                    <div className="text-white font-bold flex items-start gap-2">
                        <ShieldAlert className="w-5 h-5 flex-shrink-0 text-cyber-secondary" />
                        {result.recommendation}
                    </div>
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-cyber-primary font-mono text-sm mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> REASONING_LOG
                </h4>
                <ul className="space-y-3">
                  {result.reasoning.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 font-mono">
                      <ChevronRight className="w-4 h-4 text-cyber-secondary mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-cyber-light/30 text-xs font-mono text-cyber-secondary flex justify-between">
                <span>GENERATED BY SENTINEL AI CORE</span>
                <span>{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full border-2 border-dashed border-cyber-light/30 rounded-lg flex flex-col items-center justify-center text-cyber-secondary/50 gap-4">
            <div className="w-20 h-20 rounded-full border border-cyber-light/30 flex items-center justify-center">
                <Cpu className="w-10 h-10" />
            </div>
            <p className="font-mono text-sm">AWAITING_INPUT_STREAM</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeepScan;