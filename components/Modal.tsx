
import React from 'react';
import { ModalContent } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: ModalContent | null;
  isAnalyzing: boolean;
}

const renderGuide = (signal: ModalContent['signal']) => (
  <>
    <h3 className="text-2xl font-bold text-cyan-400 mb-4">Manual Execution Guide</h3>
    <div className="space-y-4 text-gray-300">
      <div className="p-4 rounded-lg bg-gray-700">
        <p className="font-bold text-lg text-white">Step 1: Buy on {signal.buyExchange.toUpperCase()}</p>
        <p>Login to {signal.buyExchange}, navigate to the {signal.pair} market, and place a market buy order.</p>
        <p className="mt-1 text-xs text-gray-400">Target Price: ~${signal.buyPrice.toLocaleString()}</p>
      </div>
      <div className="p-4 rounded-lg bg-gray-700">
        <p className="font-bold text-lg text-white">Step 2: Withdraw Asset</p>
        <p>Go to your wallet, find {signal.pair.split('/')[0]}, and withdraw to your {signal.sellExchange.toUpperCase()} deposit address. Use a fast network (e.g., BSC, TRON).</p>
      </div>
      <div className="p-4 rounded-lg bg-gray-700">
        <p className="font-bold text-lg text-white">Step 3: Sell on {signal.sellExchange.toUpperCase()}</p>
        <p>Once deposit is confirmed, navigate to the {signal.pair} market on {signal.sellExchange} and place a market sell order.</p>
        <p className="mt-1 text-xs text-gray-400">Target Price: ~${signal.sellPrice.toLocaleString()}</p>
      </div>
    </div>
  </>
);

const renderAnalysis = (analysisText: string, isAnalyzing: boolean) => (
  <>
    <h3 className="text-2xl font-bold text-yellow-400 mb-4">Gemini AI Signal Analysis</h3>
    {isAnalyzing ? (
      <div className="flex items-center justify-center py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    ) : (
      <div className="prose prose-invert prose-p:text-gray-300 prose-strong:text-white whitespace-pre-wrap font-sans">
        {analysisText}
      </div>
    )}
  </>
);

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, content, isAnalyzing }) => {
  if (!isOpen || !content) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gray-800 rounded-xl border border-gray-600 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {content.type === 'guide' ? renderGuide(content.signal) : renderAnalysis(content.analysisText, isAnalyzing)}
        </div>
      </div>
    </div>
  );
};

export default Modal;
