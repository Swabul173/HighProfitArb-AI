
import { useState, useEffect } from 'react';
import { Signal } from '../types';
import { EXCHANGES, PAIRS, WITHDRAWAL_FEES, SCAN_INTERVAL_MS, HIGH_PROFIT_THRESHOLD } from '../constants';

const alarmSound = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'+Array(300).join('123')); // Simple beep

const generateRandomSignal = (): Signal | null => {
  const pair = PAIRS[Math.floor(Math.random() * PAIRS.length)];
  const asset = pair.split('/')[0];

  let exchange1Idx = Math.floor(Math.random() * EXCHANGES.length);
  let exchange2Idx = Math.floor(Math.random() * EXCHANGES.length);
  while (exchange1Idx === exchange2Idx) {
    exchange2Idx = Math.floor(Math.random() * EXCHANGES.length);
  }
  const exchange1 = EXCHANGES[exchange1Idx];
  const exchange2 = EXCHANGES[exchange2Idx];

  const basePrice = 2000 + Math.random() * 65000; // Simulating prices from $2k to $67k
  const spread = 0.005 + Math.random() * 0.03; // 0.5% to 3% gross spread

  const price1 = basePrice * (1 - spread / 2);
  const price2 = basePrice * (1 + spread / 2);

  const buyPrice = Math.min(price1, price2);
  const sellPrice = Math.max(price1, price2);
  const buyExchange = price1 < price2 ? exchange1 : exchange2;
  const sellExchange = price1 < price2 ? exchange2 : exchange1;

  const grossProfitPercent = ((sellPrice - buyPrice) / buyPrice) * 100;

  const takerFeePercent = 0.1; // 0.1% taker fee on both ends
  const withdrawalFee = WITHDRAWAL_FEES[asset] || WITHDRAWAL_FEES['DEFAULT'];
  const totalFees = (buyPrice * takerFeePercent / 100) + (sellPrice * takerFeePercent / 100) + withdrawalFee;
  const feesAsPercentageOfBuy = (totalFees / buyPrice) * 100;

  const netProfitPercent = grossProfitPercent - feesAsPercentageOfBuy;
  
  if (netProfitPercent < 0.5) return null; // Only generate high-profit signals

  const liquidityBuy = 50000 + Math.random() * 3000000; // $50k to $3M
  const liquiditySell = 50000 + Math.random() * 3000000;

  const score = 85 + Math.floor(netProfitPercent * 3) + Math.floor(Math.random() * 10);

  return {
    id: `${Date.now()}-${pair}-${buyExchange}-${sellExchange}`,
    pair,
    buyExchange,
    sellExchange,
    buyPrice,
    sellPrice,
    grossProfitPercent,
    netProfitPercent,
    netProfitValue: (sellPrice - buyPrice) - totalFees,
    liquidityBuy,
    liquiditySell,
    fees: totalFees,
    timeEstimate: `${Math.floor(4 + Math.random() * 6)}-${Math.floor(10 + Math.random() * 10)} min`,
    score: Math.min(score, 100),
    timestamp: Date.now(),
  };
};

export const useArbitrageScanner = () => {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const scan = () => {
      const newSignal = generateRandomSignal();
      if (newSignal) {
        setSignals(prevSignals => [newSignal, ...prevSignals.slice(0, 49)]);

        if (newSignal.netProfitPercent >= HIGH_PROFIT_THRESHOLD) {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('🔥 HIGH PROFIT ARB!', {
              body: `${newSignal.pair} | ${newSignal.netProfitPercent.toFixed(2)}% | Buy ${newSignal.buyExchange}, Sell ${newSignal.sellExchange}`,
              icon: '/vite.svg',
            });
          }
          alarmSound.play().catch(e => console.error("Error playing sound:", e));
        }
      }
      if (isLoading) setIsLoading(false);
    };

    const intervalId = setInterval(scan, SCAN_INTERVAL_MS);
    
    // Initial scan
    setTimeout(scan, 1000);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { signals, isLoading };
};
