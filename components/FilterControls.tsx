
import React from 'react';
import { EXCHANGES } from '../constants';

interface FilterControlsProps {
  minProfit: number;
  setMinProfit: (value: number) => void;
  excludedExchanges: string[];
  setExcludedExchanges: (exchanges: string[]) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ minProfit, setMinProfit, excludedExchanges, setExcludedExchanges }) => {
  
  // This is a placeholder for a multi-select component.
  // A full implementation would require a dropdown library.
  const toggleExchange = (exchange: string) => {
    const newExcluded = excludedExchanges.includes(exchange)
      ? excludedExchanges.filter(e => e !== exchange)
      : [...excludedExchanges, exchange];
    setExcludedExchanges(newExcluded);
  };
  
  return (
    <div className="bg-gray-800/60 p-4 rounded-lg backdrop-blur-sm border border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <label htmlFor="min-profit" className="block mb-2 text-sm font-medium text-gray-300">
            Minimum Net Profit: <span className="font-bold text-cyan-400">{minProfit.toFixed(2)}%</span>
          </label>
          <input
            id="min-profit"
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={minProfit}
            onChange={(e) => setMinProfit(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-cyan-500"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-300">Exclude Exchanges</label>
          <div className="text-gray-400 text-xs">(Feature placeholder)</div>
          {/* A proper multi-select dropdown would be used here. 
              For simplicity, this UI is illustrative. */}
           <div className="p-2 bg-gray-900 rounded-md border border-gray-600 text-sm text-gray-500">
            Multi-select for {EXCHANGES.length} exchanges...
           </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;
