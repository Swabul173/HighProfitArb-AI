
export interface Signal {
  id: string;
  pair: string;
  buyExchange: string;
  sellExchange: string;
  buyPrice: number;
  sellPrice: number;
  grossProfitPercent: number;
  netProfitPercent: number;
  netProfitValue: number;
  liquidityBuy: number;
  liquiditySell: number;
  fees: number;
  timeEstimate: string;
  score: number;
  timestamp: number;
}

export interface GuideModalContent {
  type: 'guide';
  signal: Signal;
}

export interface AnalysisModalContent {
  type: 'analysis';
  signal: Signal;
  analysisText: string;
}

export type ModalContent = GuideModalContent | AnalysisModalContent;
