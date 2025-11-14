
export const EXCHANGES = [
  'binance', 'bybit', 'okx', 'gateio', 'kucoin', 'mexc', 'bitget', 'htx',
  'blofin', 'bitmart', 'lbank', 'coinex', 'bitfinex', 'kraken', 'coinbase',
  'cryptocom', 'gemini', 'bitstamp', 'ascendex', 'whitebit', 'bigone', 'phemex',
  'bingx', 'poloniex', 'bitrue', 'digifinex', 'bitvavo', 'blockchaincom',
  'exmo', 'bitopro', 'ace', 'bequant', 'probit', 'upbit', 'bithumb', 'korbit'
];

export const PAIRS = [
  'BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'DOGE/USDT', 'ADA/USDT',
  'SHIB/USDT', 'AVAX/USDT', 'TRX/USDT', 'DOT/USDT', 'LINK/USDT', 'MATIC/USDT',
  'BCH/USDT', 'LTC/USDT', 'NEAR/USDT', 'UNI/USDT', 'ICP/USDT', 'LEO/USDT',
  'ETC/USDT', 'XLM/USDT', 'ATOM/USDT', 'INJ/USDT', 'TIA/USDT', 'IMX/USDT',
  'HBAR/USDT', 'CRO/USDT', 'VET/USDT', 'MNT/USDT', 'KAS/USDT', 'RNDR/USDT'
];

export const WITHDRAWAL_FEES: { [key: string]: number } = {
  BTC: 0.0002,
  ETH: 0.001,
  SOL: 0.01,
  XRP: 0.25,
  DOGE: 5,
  USDT: 1, // TRC20 average
  DEFAULT: 5, // A default average fee in USD for other assets
};

export const SCAN_INTERVAL_MS = 7500; // Scan every 7.5 seconds
export const HIGH_PROFIT_THRESHOLD = 1.0;
