
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Signal, ModalContent } from './types';
import { useArbitrageScanner } from './hooks/useArbitrageScanner';
import Header from './components/Header';
import FilterControls from './components/FilterControls';
import SignalCard from './components/SignalCard';
import Modal from './components/Modal';
import { analyzeSignalWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [minProfit, setMinProfit] = useState(0.5);
  const [excludedExchanges, setExcludedExchanges] = useState<string[]>([]);
  const { signals, isLoading } = useArbitrageScanner();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  const filteredSignals = useMemo(() => {
    return signals
      .filter(signal => signal.netProfitPercent >= minProfit)
      .filter(signal => !excludedExchanges.includes(signal.buyExchange) && !excludedExchanges.includes(signal.sellExchange))
      .sort((a, b) => b.score - a.score);
  }, [signals, minProfit, excludedExchanges]);

  const handleShowGuide = useCallback((signal: Signal) => {
    setModalContent({ type: 'guide', signal });
    setIsModalOpen(true);
  }, []);

  const handleAnalyzeSignal = useCallback(async (signal: Signal) => {
    setModalContent({ type: 'analysis', signal, analysisText: 'Analyzing with AI...' });
    setIsModalOpen(true);
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeSignalWithGemini(signal);
      setModalContent({ type: 'analysis', signal, analysisText: analysis });
    } catch (error) {
      console.error("Gemini analysis failed:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setModalContent({ type: 'analysis', signal, analysisText: `Error: Could not analyze signal. ${errorMessage}` });
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 font-sans text-gray-200">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <FilterControls 
          minProfit={minProfit} 
          setMinProfit={setMinProfit}
          excludedExchanges={excludedExchanges}
          setExcludedExchanges={setExcludedExchanges}
        />
        
        <div className="mt-6">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">
            Live High-Profit Feed
          </h2>
          {isLoading && filteredSignals.length === 0 ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto"></div>
              <p className="mt-4 text-lg">Scanning for high-profit opportunities...</p>
            </div>
          ) : filteredSignals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSignals.map((signal) => (
                <SignalCard 
                  key={signal.id} 
                  signal={signal} 
                  onShowGuide={handleShowGuide}
                  onAnalyze={handleAnalyzeSignal}
                />
              ))}
            </div>
          ) : (
            <div className="text-center bg-gray-800 p-8 rounded-lg">
              <p className="text-lg text-gray-400">No signals found matching your criteria. Try adjusting the filters.</p>
            </div>
          )}
        </div>
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        content={modalContent} 
        isAnalyzing={isAnalyzing}
      />
    </div>
  );
};

export default App;
