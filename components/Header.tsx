
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10 shadow-lg shadow-cyan-500/10">
      <div className="container mx-auto px-4 md:px-6 py-4">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          <span className="text-white">HighProfitArb</span>
          <span className="text-cyan-400"> AI</span>
        </h1>
        <p className="text-gray-400 mt-1">Your AI-powered edge in crypto arbitrage.</p>
      </div>
    </header>
  );
};

export default Header;
