
import React from 'react';
import { Signal } from '../types';
import FlameIcon from './icons/FlameIcon';
import ArrowIcon from './icons/ArrowIcon';

interface SignalCardProps {
  signal: Signal;
  onShowGuide: (signal: Signal) => void;
  onAnalyze: (signal: Signal) => void;
}

const SignalCard: React.FC<SignalCardProps> = ({ signal, onShowGuide, onAnalyze }) => {
  const scoreColor = signal.score > 95 ? 'text-red-500' : signal.score > 90 ? 'text-orange-400' : 'text-yellow-400';
  const profitColor = signal.netProfitPercent >= 1 ? 'text-green-300' : 'text-green-400';
  const glowEffect = signal.score > 95 ? 'shadow-[0_0_20px_rgba(0,255,255,0.4)]' : signal.score > 90 ? 'shadow-[0_0_15px_rgba(0,255,255,0.2)]' : '';

  return (
    <div className={`bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden transition-all duration-300 hover:border-cyan-500 hover:shadow-cyan-500/20 ${glowEffect}`}>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-white flex items-center">
            {signal.pair}
          </h3>
          <div className="flex items-center gap-1.5 bg-gray-900 px-3 py-1 rounded-full">
            <FlameIcon className={`w-5 h-5 ${scoreColor}`} />
            <span className={`font-bold text-lg ${scoreColor}`}>{signal.score}</span>
            <span className="text-gray-400 text-sm">/100</span>
          </div>
        </div>
        
        <div className={`my-4 text-3xl font-extrabold text-center ${profitColor}`}>
          {signal.netProfitPercent.toFixed(2)}% Net Profit
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center bg-green-900/30 p-2 rounded-md">
            <span className="text-gray-400">Buy on</span>
            <span className="font-bold text-lg capitalize text-green-400">{signal.buyExchange}</span>
            <span className="font-mono text-lg text-white">@ ${signal.buyPrice.toLocaleString()}</span>
          </div>

          <div className="flex justify-center my-1"><ArrowIcon className="w-6 h-6 text-gray-500" /></div>
          
          <div className="flex justify-between items-center bg-red-900/30 p-2 rounded-md">
            <span className="text-gray-400">Sell on</span>
            <span className="font-bold text-lg capitalize text-red-400">{signal.sellExchange}</span>
            <span className="font-mono text-lg text-white">@ ${signal.sellPrice.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="mt-4 border-t border-gray-700 pt-4 text-xs text-gray-400 space-y-2">
          <div className="flex justify-between">
            <span>Profit on $50k trade:</span>
            <span className="font-mono text-white">${(50000 * signal.netProfitPercent / 100).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
          </div>
          <div className="flex justify-between">
            <span>Liquidity (Buy/Sell):</span>
            <span className="font-mono text-white">${(signal.liquidityBuy / 1000000).toFixed(2)}M / ${(signal.liquiditySell / 1000000).toFixed(2)}M</span>
          </div>
          <div className="flex justify-between">
            <span>Est. Fees & Gas:</span>
            <span className="font-mono text-white">${signal.fees.toFixed(2)}</span>
          </div>
           <div className="flex justify-between">
            <span>Est. Time:</span>
            <span className="font-mono text-white">{signal.timeEstimate}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 bg-gray-900/50 border-t border-gray-700">
        <button onClick={() => onShowGuide(signal)} className="py-3 px-4 text-sm font-semibold text-center text-cyan-400 hover:bg-cyan-900/50 transition-colors">
          Manual Guide
        </button>
        <button onClick={() => onAnalyze(signal)} className="py-3 px-4 text-sm font-semibold text-center text-yellow-400 hover:bg-yellow-900/50 transition-colors border-l border-gray-700">
          AI Analysis
        </button>
      </div>
    </div>
  );
};

export default SignalCard;
